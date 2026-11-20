// dataSources
import { CHAT_FULL_TIME_FORMATTER } from "@/dataSources/Chat";
// others
import { cn } from "@/lib/utils";

const ChatMessageBubble = ({
  text,
  createdAt,
  isOwn,
  isDimmed = false
}: {
  text: string;
  createdAt: string;
  isOwn: boolean;
  isDimmed?: boolean;
}) => (
  <p
    title={CHAT_FULL_TIME_FORMATTER.format(new Date(createdAt))}
    className={cn(
      "w-fit max-w-full rounded-2xl px-3 py-2 text-sm break-words whitespace-pre-wrap",
      isOwn
        ? "rounded-br-md bg-blue-600 text-white"
        : "bg-muted text-foreground rounded-bl-md",
      isDimmed && "opacity-70"
    )}
  >
    {text}
  </p>
);

export default ChatMessageBubble;
