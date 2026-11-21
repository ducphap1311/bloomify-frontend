// types
import type { IAssistantMessage } from "@/types/Assistant";
// components
import AssistantQuestionMessage from "./components/AssistantQuestionMessage";
import AssistantReplyMessage from "./components/AssistantReplyMessage";

const AssistantMessageRow = ({
  message,
  canRetryQuestion,
  onRetryQuestion
}: {
  message: IAssistantMessage;
  canRetryQuestion: boolean;
  onRetryQuestion: (failedQuestion: IAssistantMessage) => void;
}) =>
  message.role === "user" ? (
    <AssistantQuestionMessage
      message={message}
      canRetryQuestion={canRetryQuestion}
      onRetryQuestion={onRetryQuestion}
    />
  ) : (
    <AssistantReplyMessage message={message} />
  );

export default AssistantMessageRow;
