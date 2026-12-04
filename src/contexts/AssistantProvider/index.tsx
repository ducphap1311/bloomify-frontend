"use client";
// libs
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState
} from "react";
import { toast } from "sonner";
// types
import type {
  IAskAssistantInput,
  IAssistantMessage,
  IAssistantMessagesResponse
} from "@/types/Assistant";
import type { SetState } from "@/types/common";
// contexts
import { useChat } from "@/contexts/ChatProvider";
// dataSources
import {
  ASSISTANT_INTERRUPTED_REPLY,
  createAssistantMessage,
  getAssistantQuotaResetTime,
  getAssistantRetryHint,
  toAssistantMessage,
  upsertAssistantToolStep
} from "@/dataSources/Assistant";
// others
import CONSTANTS from "@/constants";
import { getApiError, isPlanLimitError } from "@/lib/errors";
import { showUpgradePrompt } from "@/lib/utils";
import { askAssistantStream } from "@/services/assistant/askStream";
import axiosClient from "@/services/axios";

const { ASSISTANT_MESSAGES, PLAYLISTS } = CONSTANTS.ENDPOINTS;
const { PLAN_LIMIT_REACHED } = CONSTANTS.ERROR_CODES;

const MESSAGES_QUERY_KEY = [ASSISTANT_MESSAGES];
const NO_MESSAGES: IAssistantMessage[] = [];

const hasUnsyncedMessages = (messages: IAssistantMessage[] = []) =>
  messages.some((message) => message.status !== "sent" || message.isLocalOnly);

interface IAskQuestionVariables extends IAskAssistantInput {
  questionId: string;
  answerId: string;
}

interface IAssistantContextValue {
  messages: IAssistantMessage[];
  isLoadingMessages: boolean;
  isMessagesError: boolean;
  messagesError: unknown;
  refetchMessages: () => void;
  questionDraft: string;
  setQuestionDraft: SetState<string>;
  isAnswering: boolean;
  isClearingConversation: boolean;
  canAskQuestion: boolean;
  askQuestion: (question: string) => void;
  retryQuestion: (failedQuestion: IAssistantMessage) => void;
  clearConversation: () => void;
}

const AssistantContext = createContext<IAssistantContextValue | null>(null);

export const AssistantProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const queryClient = useQueryClient();
  const { isChatOpen, activeTab } = useChat();
  const [questionDraft, setQuestionDraft] = useState<string>("");

  const messagesQuery = useQuery({
    queryKey: MESSAGES_QUERY_KEY,
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<IAssistantMessagesResponse>(
        ASSISTANT_MESSAGES,
        { signal }
      );

      return data.messages.map(toAssistantMessage);
    },
    enabled: isChatOpen && activeTab === "assistant",
    staleTime: (query) =>
      queryClient.isMutating({ mutationKey: MESSAGES_QUERY_KEY }) > 0 ||
      hasUnsyncedMessages(query.state.data)
        ? Infinity
        : 0,
    refetchOnWindowFocus: true,
    retry: false
  });

  const updateMessages = useCallback(
    (updater: (messages: IAssistantMessage[]) => IAssistantMessage[]) =>
      queryClient.setQueryData<IAssistantMessage[]>(
        MESSAGES_QUERY_KEY,
        (current = []) => updater(current)
      ),
    [queryClient]
  );

  const updateMessage = useCallback(
    (
      messageId: string,
      patch: (message: IAssistantMessage) => Partial<IAssistantMessage>
    ) =>
      updateMessages((messages) =>
        messages.map((message) =>
          message.id === messageId ? { ...message, ...patch(message) } : message
        )
      ),
    [updateMessages]
  );

  const removeMessage = useCallback(
    (messageId: string) =>
      updateMessages((messages) =>
        messages.filter((message) => message.id !== messageId)
      ),
    [updateMessages]
  );

  const askQuestionMutation = useMutation({
    mutationFn: async ({ question, answerId }: IAskQuestionVariables) => {
      let bufferedAnswerText = "";
      let flushFrameId: number | null = null;

      const flushBufferedAnswerText = () => {
        flushFrameId = null;
        const text = bufferedAnswerText;
        bufferedAnswerText = "";
        updateMessage(answerId, (answer) => ({ text: answer.text + text }));
      };

      try {
        return await askAssistantStream(question, {
          onDelta: (text) => {
            bufferedAnswerText += text;
            flushFrameId ??= requestAnimationFrame(flushBufferedAnswerText);
          },
          onTool: (step) =>
            updateMessage(answerId, (answer) => ({
              steps: upsertAssistantToolStep(answer.steps, step)
            })),
          onAction: (action) => {
            updateMessage(answerId, (answer) => ({
              actions: [...(answer.actions ?? []), action]
            }));
            void queryClient.invalidateQueries({ queryKey: [PLAYLISTS] });
          },
          onLimit: ({ msg, code }) => {
            if (code === PLAN_LIMIT_REACHED) showUpgradePrompt(msg);
          }
        });
      } finally {
        if (flushFrameId !== null) cancelAnimationFrame(flushFrameId);
        if (bufferedAnswerText) flushBufferedAnswerText();
      }
    },
    mutationKey: MESSAGES_QUERY_KEY,
    networkMode: "always",
    meta: { skipGlobalToast: true, skipUpgradePrompt: true },
    retry: 0,

    onSuccess: ({ event, answer, actions }, { questionId, answerId }) => {
      const isLocalOnly = event === "refusal";

      updateMessage(questionId, () => ({ status: "sent", isLocalOnly }));
      updateMessage(answerId, () => ({
        text: answer,
        status: "sent",
        isLocalOnly,
        steps: undefined,
        actions
      }));
    },
    onError: (error, { questionId, answerId, question }) => {
      const { msg, status, retryAfterSeconds } = getApiError(error);
      const hasChangedLibrary = queryClient
        .getQueryData<IAssistantMessage[]>(MESSAGES_QUERY_KEY)
        ?.some((message) => message.id === answerId && message.actions?.length);

      if (hasChangedLibrary) {
        updateMessage(questionId, () => ({
          status: "sent",
          isLocalOnly: true
        }));
        updateMessage(answerId, (answer) => ({
          text: answer.text || ASSISTANT_INTERRUPTED_REPLY,
          status: "sent",
          isLocalOnly: true,
          steps: undefined
        }));
        toast.error(msg);
        return;
      }

      removeMessage(answerId);

      if (isPlanLimitError(error)) {
        removeMessage(questionId);
        setQuestionDraft((current) => current || question);
        showUpgradePrompt(
          `${msg.replace(/\.$/, "")}. Your free questions reset at ${getAssistantQuotaResetTime()}.`
        );
        return;
      }

      updateMessage(questionId, () => ({ status: "failed" }));
      toast.error(msg, {
        description: getAssistantRetryHint(status, retryAfterSeconds)
      });
    }
  });

  const clearConversationMutation = useMutation({
    mutationKey: MESSAGES_QUERY_KEY,
    mutationFn: () => axiosClient.delete(ASSISTANT_MESSAGES),
    networkMode: "always",
    retry: 0,

    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: MESSAGES_QUERY_KEY });
      const previousMessages =
        queryClient.getQueryData<IAssistantMessage[]>(MESSAGES_QUERY_KEY);
      queryClient.setQueryData<IAssistantMessage[]>(MESSAGES_QUERY_KEY, []);

      return { previousMessages };
    },
    onError: (_error, _variables, onMutateResult) =>
      queryClient.setQueryData(
        MESSAGES_QUERY_KEY,
        onMutateResult?.previousMessages
      )
  });

  const { mutate: mutateAskQuestion, isPending: isAnswering } =
    askQuestionMutation;
  const { mutate: mutateClearConversation, isPending: isClearingConversation } =
    clearConversationMutation;
  const canAskQuestion =
    messagesQuery.data !== undefined && !isAnswering && !isClearingConversation;

  const askQuestion = useCallback(
    (text: string) => {
      const question = text.trim();
      if (!question || !canAskQuestion) return;

      const questionMessage = createAssistantMessage(
        "user",
        question,
        "pending"
      );
      const answerMessage = createAssistantMessage(
        "assistant",
        "",
        "streaming"
      );
      void queryClient.cancelQueries({ queryKey: MESSAGES_QUERY_KEY });
      updateMessages((messages) => [
        ...messages,
        questionMessage,
        answerMessage
      ]);
      mutateAskQuestion({
        question,
        questionId: questionMessage.id,
        answerId: answerMessage.id
      });
    },
    [canAskQuestion, mutateAskQuestion, queryClient, updateMessages]
  );

  const retryQuestion = useCallback(
    (failedQuestion: IAssistantMessage) => {
      if (!canAskQuestion) return;

      removeMessage(failedQuestion.id);
      askQuestion(failedQuestion.text);
    },
    [askQuestion, canAskQuestion, removeMessage]
  );

  const clearConversation = useCallback(() => {
    if (isAnswering || isClearingConversation) return;

    mutateClearConversation();
  }, [isAnswering, isClearingConversation, mutateClearConversation]);

  const { refetch } = messagesQuery;
  const refetchMessages = useCallback(() => {
    refetch();
  }, [refetch]);

  const contextValue = useMemo(
    () => ({
      messages: messagesQuery.data ?? NO_MESSAGES,
      isLoadingMessages: messagesQuery.isLoading,
      isMessagesError: messagesQuery.isLoadingError,
      messagesError: messagesQuery.error,
      refetchMessages,
      questionDraft,
      setQuestionDraft,
      isAnswering,
      isClearingConversation,
      canAskQuestion,
      askQuestion,
      retryQuestion,
      clearConversation
    }),
    [
      messagesQuery.data,
      messagesQuery.isLoading,
      messagesQuery.isLoadingError,
      messagesQuery.error,
      refetchMessages,
      questionDraft,
      isAnswering,
      isClearingConversation,
      canAskQuestion,
      askQuestion,
      retryQuestion,
      clearConversation
    ]
  );

  return (
    <AssistantContext.Provider value={contextValue}>
      {children}
    </AssistantContext.Provider>
  );
};

export const useAssistant = () => {
  const context = useContext(AssistantContext);
  if (!context) {
    throw new Error("useAssistant must be used within AssistantProvider");
  }

  return context;
};
