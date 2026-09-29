"use client";
// libs
import { useQuery } from "@tanstack/react-query";
// types
import type { IChatUnreadAndPresence } from "@/types/Chat";
// hooks
import { useChat } from "@/contexts/ChatProvider";
import useAuthStatus from "./useAuthStatus";
// dataSources
import { CHAT_POLL_INTERVAL_MS } from "@/dataSources/Chat";
// others
import CONSTANTS from "@/constants";
import { getChatTransport } from "@/services/chat/transport";

const { CHAT_UNREAD_AND_PRESENCE } = CONSTANTS.ENDPOINTS;

const UNKNOWN: IChatUnreadAndPresence = {
  unreadCount: 0,
  isAdminOnline: false
};

const useChatUnreadAndPresence = (): IChatUnreadAndPresence => {
  const { isRealtimeConnected } = useChat();
  const authStatus = useAuthStatus();

  const { data } = useQuery({
    queryKey: [CHAT_UNREAD_AND_PRESENCE],
    queryFn: ({ signal }) => getChatTransport().fetchUnreadAndPresence(signal),
    enabled: authStatus === "authenticated",
    staleTime: Infinity,
    refetchInterval: isRealtimeConnected ? false : CHAT_POLL_INTERVAL_MS
  });

  return data ?? UNKNOWN;
};

export default useChatUnreadAndPresence;
