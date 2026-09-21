// types
import type { IChatMessage } from "@/types/Chat";
// dataSources
import { CHAT_FULL_TIME_FORMATTER } from "@/dataSources/Chat";
// others
import { cn } from "@/lib/utils";

const ChatMessageBubble = ({
  message,
  isOwn
}: {
  message: IChatMessage;
  isOwn: boolean;
}) => (
  <p
    title={CHAT_FULL_TIME_FORMATTER.format(new Date(message.createdAt))}
    className={cn(
      "w-fit max-w-full rounded-2xl px-3 py-2 text-sm break-words whitespace-pre-wrap",
      isOwn
        ? "rounded-br-md bg-blue-600 text-white"
        : "bg-muted text-foreground rounded-bl-md",
      message.status !== undefined && message.status !== "sent" && "opacity-70"
    )}
  >
    {message.text}
  </p>
);

export default ChatMessageBubble;
