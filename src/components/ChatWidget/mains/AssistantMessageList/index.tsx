"use client";
// libs
import { useRef } from "react";
// components
import AssistantEmptyState from "../../components/AssistantEmptyState";
import AssistantMessageRow from "../../components/AssistantMessageRow";
import ChatMessageSkeleton from "../../components/ChatMessageSkeleton";
import ChatMessagesError from "../../components/ChatMessagesError";
import ChatTypingIndicator from "../../components/ChatTypingIndicator";
// hooks
import { useAssistant, useAssistantScroll } from "@/hooks";

const AssistantMessageList = () => {
  const listRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const {
    messages,
    isLoadingMessages,
    isMessagesError,
    messagesError,
    refetchMessages,
    canAskQuestion,
    askQuestion,
    retryQuestion
  } = useAssistant();

  useAssistantScroll(listRef, contentRef, messages);

  const renderConversation = () => {
    if (isLoadingMessages) return <ChatMessageSkeleton />;
    if (isMessagesError)
      return (
        <ChatMessagesError error={messagesError} onRetry={refetchMessages} />
      );
    if (messages.length === 0)
      return (
        <AssistantEmptyState
          isDisabled={!canAskQuestion}
          onAskQuestion={askQuestion}
        />
      );

    return (
      <div role="log" className="flex flex-col gap-3">
        {messages.map((message) =>
          message.status === "streaming" && !message.text ? (
            <ChatTypingIndicator key={message.id} variant="assistant" />
          ) : (
            <AssistantMessageRow
              key={message.id}
              message={message}
              canRetryQuestion={canAskQuestion}
              onRetryQuestion={retryQuestion}
            />
          )
        )}
      </div>
    );
  };

  return (
    <div className="relative min-h-0 flex-1">
      <div ref={listRef} className="relative h-full overflow-y-auto p-3">
        <div ref={contentRef} className="flex min-h-full flex-col gap-3">
          {renderConversation()}
        </div>
      </div>
    </div>
  );
};

export default AssistantMessageList;
