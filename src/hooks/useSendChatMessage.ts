"use client";
// types
import type { IChatMessage } from "@/types/Chat";

const noopSend = (_text: string) => {};
const noopRetry = (_message: IChatMessage) => {};

const useSendChatMessage = () => ({
  send: noopSend,
  retry: noopRetry
});

export default useSendChatMessage;
