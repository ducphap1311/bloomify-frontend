"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// types
import type { IChatUnreadAndPresence } from "@/types/Chat";
// others
import CONSTANTS from "@/constants";
import { getChatTransport } from "@/services/chat/transport";

const { CHAT_UNREAD_AND_PRESENCE } = CONSTANTS.ENDPOINTS;

const useMarkChatRead = () => {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: (lastMessageId: string) =>
      getChatTransport().markRead(lastMessageId),
    meta: { skipGlobalToast: true },
    onMutate: () => {
      queryClient.setQueryData<IChatUnreadAndPresence>(
        [CHAT_UNREAD_AND_PRESENCE],
        (cached) => cached && { ...cached, unreadCount: 0 }
      );
    }
  });

  return { markRead: mutate };
};

export default useMarkChatRead;
