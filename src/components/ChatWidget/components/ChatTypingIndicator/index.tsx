// types
import type { TChatTab } from "@/types/Chat";
// components
import ChatSupportAvatar from "../ChatSupportAvatar";
// dataSources
import { ASSISTANT } from "@/dataSources/Assistant";
import { CHAT_SUPPORT } from "@/dataSources/Chat";

const DOT_DELAYS = ["", "[animation-delay:0.2s]", "[animation-delay:0.4s]"];

const ChatTypingIndicator = ({
  variant = "support"
}: {
  variant?: TChatTab;
}) => (
  <div className="flex justify-start gap-2">
    <ChatSupportAvatar size="sm" variant={variant} />
    <div className="bg-muted flex items-center gap-1 rounded-2xl rounded-bl-md px-3.5 py-3.5">
      <span role="status" className="sr-only">
        {variant === "assistant" ? ASSISTANT.name : CHAT_SUPPORT.name} is typing
      </span>
      {DOT_DELAYS.map((delay, index) => (
        <span
          key={index}
          aria-hidden
          className={`bg-muted-foreground size-1.5 animate-[bubble_1.2s_ease-in-out_infinite] rounded-full motion-reduce:animate-none ${delay}`}
        />
      ))}
    </div>
  </div>
);

export default ChatTypingIndicator;
