"use client";
// types
import type { IChatMessage } from "@/types/Chat";
// mocks
import { MOCK_CHAT_MESSAGES, MOCK_CHAT_STATE } from "@/mocks/Chat";

const EMPTY_MESSAGES: IChatMessage[] = [];
const MOCK_ERROR = new Error("Mock: could not load this conversation.");
const noop = () => {};

const MESSAGES =
  MOCK_CHAT_STATE === "messages" ? MOCK_CHAT_MESSAGES : EMPTY_MESSAGES;

const useChatMessages = () => ({
  messages: MESSAGES,
  isLoading: MOCK_CHAT_STATE === "loading",
  isError: MOCK_CHAT_STATE === "error",
  error: MOCK_CHAT_STATE === "error" ? MOCK_ERROR : null,
  refetch: noop,
  hasNextPage: false,
  fetchNextPage: noop,
  isFetchingNextPage: false
});

export default useChatMessages;
