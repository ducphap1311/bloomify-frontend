"use client";
// components
import ChatDraftInput from "../../components/ChatDraftInput";
import ChatDraftLengthCounter from "../../components/ChatDraftLengthCounter";
import ChatSendButton from "../../components/ChatSendButton";
// hooks
import { useAssistant } from "@/hooks";
// dataSources
import { CHAT_MAX_MESSAGE_LENGTH } from "@/dataSources/Chat";

const AssistantComposer = ({
  composerRef
}: {
  composerRef: React.RefObject<HTMLTextAreaElement | null>;
}) => {
  const { questionDraft, setQuestionDraft, askQuestion, canAskQuestion } =
    useAssistant();

  const trimmedDraft = questionDraft.trim();
  const canSend =
    canAskQuestion &&
    trimmedDraft.length > 0 &&
    questionDraft.length <= CHAT_MAX_MESSAGE_LENGTH;

  const handleSend = () => {
    if (!canSend) return;

    askQuestion(trimmedDraft);
    setQuestionDraft("");
  };

  return (
    <div className="bg-background flex shrink-0 flex-col gap-1 border-t p-3">
      <div className="flex items-end gap-2">
        <ChatDraftInput
          inputRef={composerRef}
          value={questionDraft}
          onChange={setQuestionDraft}
          onSend={handleSend}
          label="Ask a question"
        />
        <ChatSendButton disabled={!canSend} onSend={handleSend} />
      </div>
      <ChatDraftLengthCounter draftLength={questionDraft.length} />
    </div>
  );
};

export default AssistantComposer;
