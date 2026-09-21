// types
import type { IChatMessage } from "@/types/Chat";
// components
import ChatDateSeparator from "../ChatDateSeparator";
import ChatMessageGroup from "../ChatMessageGroup";
import ChatTypingIndicator from "../ChatTypingIndicator";
// dataSources
import { getChatMessageKey, groupChatMessages } from "@/dataSources/Chat";

const ChatMessageLog = ({
  messages,
  isAdminTyping,
  onRetry
}: {
  messages: IChatMessage[];
  isAdminTyping: boolean;
  onRetry: (message: IChatMessage) => void;
}) => {
  const lastOwnMessage = messages.findLast(
    (message) => message.sender === "user"
  );
  const lastOwnMessageKey = lastOwnMessage
    ? getChatMessageKey(lastOwnMessage)
    : null;

  return (
    <div role="log" className="flex flex-col gap-3">
      {groupChatMessages(messages).map((listItem) =>
        listItem.type === "date" ? (
          <ChatDateSeparator key={listItem.key} label={listItem.label} />
        ) : (
          <ChatMessageGroup
            key={listItem.key}
            sender={listItem.sender}
            messages={listItem.messages}
            lastOwnMessageKey={lastOwnMessageKey}
            onRetry={onRetry}
          />
        )
      )}
      {isAdminTyping && <ChatTypingIndicator />}
    </div>
  );
};

export default ChatMessageLog;
