// types
import type { IChatMessage } from "@/types/Chat";

const ChatMessageStatus = ({
  message,
  isLastOwnMessage,
  onRetry
}: {
  message: IChatMessage;
  isLastOwnMessage: boolean;
  onRetry: () => void;
}) => {
  if (message.status === "sending")
    return (
      <span className="text-muted-foreground px-1 text-[11px]">Sending…</span>
    );

  if (message.status === "failed")
    return (
      <span className="text-destructive flex items-center gap-1 px-1 text-[11px]">
        Not sent
        <span aria-hidden>·</span>
        <button
          type="button"
          onClick={onRetry}
          className="cursor-pointer font-medium underline underline-offset-2 hover:no-underline"
        >
          Retry
        </button>
      </span>
    );
  if (isLastOwnMessage && message.readAt)
    return <span className="text-muted-foreground px-1 text-[11px]">Seen</span>;

  return null;
};

export default ChatMessageStatus;
