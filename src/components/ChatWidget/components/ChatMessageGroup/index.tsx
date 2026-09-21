// types
import type { IChatMessage, TChatSender } from "@/types/Chat";
// components
import ChatGroupTimestamp from "../ChatGroupTimestamp";
import ChatMessageRow from "../ChatMessageRow";
import ChatSupportAvatar from "../ChatSupportAvatar";
// dataSources
import { CHAT_SUPPORT, getChatMessageKey } from "@/dataSources/Chat";
// others
import { cn } from "@/lib/utils";

const ChatMessageGroup = ({
  sender,
  messages,
  lastOwnMessageKey,
  onRetry
}: {
  sender: TChatSender;
  messages: IChatMessage[];
  lastOwnMessageKey: string | null;
  onRetry: (message: IChatMessage) => void;
}) => {
  const isOwn = sender === "user";
  const lastMessage = messages.at(-1);

  return (
    <div className={cn("flex gap-2", isOwn ? "justify-end" : "justify-start")}>
      {!isOwn && <ChatSupportAvatar size="sm" />}

      <div
        className={cn(
          "flex max-w-[85%] min-w-0 flex-col gap-1",
          isOwn ? "items-end" : "items-start"
        )}
      >
        <span className="sr-only">{isOwn ? "You" : CHAT_SUPPORT.name}</span>

        {messages.map((message) => {
          const messageKey = getChatMessageKey(message);

          return (
            <ChatMessageRow
              key={messageKey}
              message={message}
              isOwn={isOwn}
              isLastOwnMessage={messageKey === lastOwnMessageKey}
              onRetry={() => onRetry(message)}
            />
          );
        })}

        {lastMessage && <ChatGroupTimestamp isoDate={lastMessage.createdAt} />}
      </div>
    </div>
  );
};

export default ChatMessageGroup;
