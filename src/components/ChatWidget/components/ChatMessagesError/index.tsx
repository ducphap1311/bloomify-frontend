// components
import ErrorState from "@/components/ErrorState";
// others
import { getErrorMessage } from "@/lib/errors";

const ChatMessagesError = ({
  error,
  onRetry
}: {
  error: unknown;
  onRetry: () => void;
}) => (
  <ErrorState
    compact
    title="Could not load messages"
    description={getErrorMessage(error)}
    onRetry={onRetry}
  />
);

export default ChatMessagesError;
