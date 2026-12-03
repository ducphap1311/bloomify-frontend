// components
import { Button } from "@/components/ui/button";
import ChatSupportAvatar from "../ChatSupportAvatar";
// dataSources
import {
  ASSISTANT,
  ASSISTANT_SUGGESTED_QUESTIONS
} from "@/dataSources/Assistant";

const AssistantEmptyState = ({
  isDisabled,
  onAskQuestion
}: {
  isDisabled: boolean;
  onAskQuestion: (question: string) => void;
}) => (
  <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-8 text-center">
    <ChatSupportAvatar size="lg" variant="assistant" />
    <div className="flex flex-col gap-1">
      <p className="font-medium">Hi 👋 I&apos;m {ASSISTANT.name}</p>
      <p className="text-muted-foreground text-sm">
        Ask me about Bloomify, or let me build a playlist for you.
      </p>
    </div>
    <div className="flex flex-wrap justify-center gap-2">
      {ASSISTANT_SUGGESTED_QUESTIONS.map((question) => (
        <Button
          key={question}
          type="button"
          variant="outline"
          size="sm"
          disabled={isDisabled}
          onClick={() => onAskQuestion(question)}
          className="h-auto cursor-pointer rounded-full py-1.5 text-left whitespace-normal"
        >
          {question}
        </Button>
      ))}
    </div>
  </div>
);

export default AssistantEmptyState;
