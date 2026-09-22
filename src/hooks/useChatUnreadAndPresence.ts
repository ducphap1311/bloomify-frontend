"use client";
// types
import type { IChatUnreadAndPresence } from "@/types/Chat";
// mocks
import { MOCK_CHAT_UNREAD_AND_PRESENCE } from "@/mocks/Chat";

const useChatUnreadAndPresence = (): IChatUnreadAndPresence =>
  MOCK_CHAT_UNREAD_AND_PRESENCE;

export default useChatUnreadAndPresence;
