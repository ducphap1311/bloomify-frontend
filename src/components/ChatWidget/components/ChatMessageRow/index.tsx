// types
import type { IChatMessage } from "@/types/Chat";
// components
import ChatMessageBubble from "../ChatMessageBubble";
import ChatMessageStatus from "../ChatMessageStatus";
// others
import { cn } from "@/lib/utils";

const ChatMessageRow = ({
  message,
  isOwn,
  isLastOwnMessage,
  onRetry
}: {
  message: IChatMessage;
  isOwn: boolean;
  isLastOwnMessage: boolean;
  onRetry: () => void;
}) => (
  <div
    className={cn(
      "flex max-w-full flex-col gap-0.5",
      isOwn ? "items-end" : "items-start"
    )}
  >
    <ChatMessageBubble
      text={message.text}
      createdAt={message.createdAt}
      isOwn={isOwn}
      isDimmed={message.status !== undefined && message.status !== "sent"}
    />
    <ChatMessageStatus
      message={message}
      isLastOwnMessage={isLastOwnMessage}
      onRetry={onRetry}
    />
  </div>
);

export default ChatMessageRow;
