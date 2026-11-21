// types
import type { IAssistantMessage } from "@/types/Assistant";
// components
import AssistantReplyContent from "@/components/ChatWidget/components/AssistantReplyContent";
import ChatGroupTimestamp from "@/components/ChatWidget/components/ChatGroupTimestamp";
import ChatSupportAvatar from "@/components/ChatWidget/components/ChatSupportAvatar";
// dataSources
import { ASSISTANT } from "@/dataSources/Assistant";
import { CHAT_FULL_TIME_FORMATTER } from "@/dataSources/Chat";

const AssistantReplyMessage = ({ message }: { message: IAssistantMessage }) => (
  <div className="flex justify-start gap-2">
    <ChatSupportAvatar size="sm" variant="assistant" />
    <div className="flex max-w-[85%] min-w-0 flex-col items-start gap-1">
      <span className="sr-only">{ASSISTANT.name}</span>
      <div
        title={CHAT_FULL_TIME_FORMATTER.format(new Date(message.createdAt))}
        className="bg-muted text-foreground w-fit max-w-full rounded-2xl rounded-bl-md px-3 py-2 text-sm"
      >
        <AssistantReplyContent
          text={message.text}
          isStreaming={message.status === "streaming"}
        />
      </div>
      {message.status === "sent" && (
        <ChatGroupTimestamp isoDate={message.createdAt} />
      )}
    </div>
  </div>
);

export default AssistantReplyMessage;
