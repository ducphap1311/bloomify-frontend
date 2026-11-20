// types
import type { IAssistantMessage } from "@/types/Assistant";
// components
import ChatMessageBubble from "@/components/ChatWidget/components/ChatMessageBubble";

const AssistantQuestionMessage = ({
  message,
  canRetryQuestion,
  onRetryQuestion
}: {
  message: IAssistantMessage;
  canRetryQuestion: boolean;
  onRetryQuestion: (failedQuestion: IAssistantMessage) => void;
}) => (
  <div className="flex justify-end">
    <div className="flex max-w-[85%] min-w-0 flex-col items-end gap-0.5">
      <span className="sr-only">You</span>
      <ChatMessageBubble
        text={message.text}
        createdAt={message.createdAt}
        isOwn
        isDimmed={message.status === "failed"}
      />
      {message.status === "failed" && (
        <span className="text-destructive flex items-center gap-1 px-1 text-[11px]">
          Not sent
          <span aria-hidden>·</span>
          <button
            type="button"
            onClick={() => onRetryQuestion(message)}
            disabled={!canRetryQuestion}
            className="cursor-pointer font-medium underline underline-offset-2 hover:no-underline disabled:cursor-not-allowed disabled:opacity-50"
          >
            Retry
          </button>
        </span>
      )}
    </div>
  </div>
);

export default AssistantQuestionMessage;
