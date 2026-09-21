"use client";
// types
import type { IChatUnreadAndPresence } from "@/types/Chat";
// dataSources
import { CHAT_PREVIEW_UNREAD_AND_PRESENCE } from "@/dataSources/Chat/preview";

const useChatUnreadAndPresence = (): IChatUnreadAndPresence =>
  CHAT_PREVIEW_UNREAD_AND_PRESENCE;

export default useChatUnreadAndPresence;
