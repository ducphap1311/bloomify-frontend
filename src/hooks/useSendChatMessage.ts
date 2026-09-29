"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { IChatMessage, ISendChatMessageInput } from "@/types/Chat";
// others
import { patchChatMessage, upsertChatMessage } from "@/services/chat/cache";
import { getChatTransport } from "@/services/chat/transport";

const useSendChatMessage = () => {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: (input: ISendChatMessageInput) =>
      getChatTransport().sendMessage(input),
    meta: { skipGlobalToast: true },
    retry: 0,

    onMutate: ({ text, clientId }) => {
      upsertChatMessage(queryClient, {
        _id: clientId,
        clientId,
        sender: "user",
        text,
        createdAt: new Date().toISOString(),
        readAt: null,
        status: "sending"
      });
    },
    onSuccess: (saved) =>
      upsertChatMessage(queryClient, { ...saved, status: "sent" }),
    onError: (_error, { clientId }) =>
      patchChatMessage(queryClient, clientId, { status: "failed" })
  });

  return {
    send: (text: string) => mutate({ text, clientId: crypto.randomUUID() }),
    retry: (message: IChatMessage) => {
      if (!message.clientId) return;

      mutate({ text: message.text, clientId: message.clientId });
    }
  };
};

export default useSendChatMessage;
