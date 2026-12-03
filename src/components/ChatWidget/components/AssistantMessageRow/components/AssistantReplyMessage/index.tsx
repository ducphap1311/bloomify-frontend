// types
import type { IAssistantMessage } from "@/types/Assistant";
// components
import AssistantPlaylistCard from "@/components/ChatWidget/components/AssistantPlaylistCard";
import AssistantReplyContent from "@/components/ChatWidget/components/AssistantReplyContent";
import AssistantToolSteps from "@/components/ChatWidget/components/AssistantToolSteps";
import ChatGroupTimestamp from "@/components/ChatWidget/components/ChatGroupTimestamp";
import ChatSupportAvatar from "@/components/ChatWidget/components/ChatSupportAvatar";
import ChatTypingDots from "@/components/ChatWidget/components/ChatTypingDots";
// dataSources
import { ASSISTANT } from "@/dataSources/Assistant";
import { CHAT_FULL_TIME_FORMATTER } from "@/dataSources/Chat";

const AssistantReplyMessage = ({ message }: { message: IAssistantMessage }) => {
  const isStreaming = message.status === "streaming";

  const renderReply = () => {
    if (message.text) {
      return (
        <div
          title={CHAT_FULL_TIME_FORMATTER.format(new Date(message.createdAt))}
          className="bg-muted text-foreground w-fit max-w-full rounded-2xl rounded-bl-md px-3 py-2 text-sm"
        >
          <AssistantReplyContent
            text={message.text}
            isStreaming={isStreaming}
          />
        </div>
      );
    }
    if (isStreaming) {
      return <ChatTypingDots label={`${ASSISTANT.name} is typing`} />;
    }

    return null;
  };

  return (
    <div className="flex justify-start gap-2">
      <ChatSupportAvatar size="sm" variant="assistant" />
      <div className="flex max-w-[85%] min-w-0 flex-col items-start gap-1">
        <span className="sr-only">{ASSISTANT.name}</span>
        {renderReply()}
        {message.steps?.length ? (
          <AssistantToolSteps steps={message.steps} />
        ) : null}
        {message.actions?.map((action, index) => (
          <AssistantPlaylistCard
            key={`${index}-${action.playlistId}`}
            action={action}
          />
        ))}
        {message.status === "sent" && (
          <ChatGroupTimestamp isoDate={message.createdAt} />
        )}
      </div>
    </div>
  );
};

export default AssistantReplyMessage;
