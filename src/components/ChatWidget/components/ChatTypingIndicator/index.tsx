// types
import type { TChatTab } from "@/types/Chat";
// components
import ChatSupportAvatar from "../ChatSupportAvatar";
import ChatTypingDots from "../ChatTypingDots";
// dataSources
import { ASSISTANT } from "@/dataSources/Assistant";
import { CHAT_SUPPORT } from "@/dataSources/Chat";

const ChatTypingIndicator = ({
  variant = "support"
}: {
  variant?: TChatTab;
}) => (
  <div className="flex justify-start gap-2">
    <ChatSupportAvatar size="sm" variant={variant} />
    <ChatTypingDots
      label={`${variant === "assistant" ? ASSISTANT.name : CHAT_SUPPORT.name} is typing`}
    />
  </div>
);

export default ChatTypingIndicator;
