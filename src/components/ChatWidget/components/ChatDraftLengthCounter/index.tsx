// dataSources
import {
  CHAT_COUNTER_THRESHOLD,
  CHAT_MAX_MESSAGE_LENGTH
} from "@/dataSources/Chat";
// others
import { cn } from "@/lib/utils";

const ChatDraftLengthCounter = ({ draftLength }: { draftLength: number }) => {
  if (draftLength < CHAT_MAX_MESSAGE_LENGTH * CHAT_COUNTER_THRESHOLD)
    return null;

  return (
    <span
      className={cn(
        "self-end text-[11px]",
        draftLength > CHAT_MAX_MESSAGE_LENGTH
          ? "text-destructive"
          : "text-muted-foreground"
      )}
    >
      {draftLength} / {CHAT_MAX_MESSAGE_LENGTH}
    </span>
  );
};

export default ChatDraftLengthCounter;
