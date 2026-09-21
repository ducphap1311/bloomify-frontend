"use client";
// libs
import { useRef } from "react";
// components
import ChatEmptyState from "../../components/ChatEmptyState";
import ChatLoadEarlier from "../../components/ChatLoadEarlier";
import ChatMessageLog from "../../components/ChatMessageLog";
import ChatMessageSkeleton from "../../components/ChatMessageSkeleton";
import ChatMessagesError from "../../components/ChatMessagesError";
import ChatScrollToBottom from "../../components/ChatScrollToBottom";
// hooks
import {
  useChat,
  useChatMessages,
  useChatScroll,
  useInfiniteScroll,
  useSendChatMessage
} from "@/hooks";

const ChatMessageList = () => {
  const listRef = useRef<HTMLDivElement>(null);
  const { isAdminTyping } = useChat();
  const {
    messages,
    isLoading,
    isError,
    error,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage
  } = useChatMessages();
  const { retry } = useSendChatMessage();
  const { unseenCount, scrollToBottom } = useChatScroll(listRef, messages);
  const sentinelRef = useInfiniteScroll(
    fetchNextPage,
    hasNextPage && !isFetchingNextPage,
    { root: listRef, rootMargin: "120px" }
  );

  const renderConversation = () => {
    if (isLoading) return <ChatMessageSkeleton />;
    if (isError) return <ChatMessagesError error={error} onRetry={refetch} />;
    if (messages.length === 0) return <ChatEmptyState />;

    return (
      <>
        <ChatLoadEarlier {...{ isFetchingNextPage, sentinelRef }} />
        <ChatMessageLog
          messages={messages}
          isAdminTyping={isAdminTyping}
          onRetry={retry}
        />
      </>
    );
  };

  return (
    <div className="relative min-h-0 flex-1">
      <div
        ref={listRef}
        className="flex h-full flex-col gap-3 overflow-y-auto p-3"
      >
        {renderConversation()}
      </div>
      <ChatScrollToBottom
        unseenCount={unseenCount}
        onScrollToBottom={scrollToBottom}
      />
    </div>
  );
};

export default ChatMessageList;
