// components
import { Textarea } from "@/components/ui/textarea";

const ChatDraftInput = ({
  inputRef,
  value,
  onChange,
  onSend,
  label = "Write a message"
}: {
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  label?: string;
}) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey) return;
    if (event.nativeEvent.isComposing) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    event.preventDefault();
    onSend();
  };

  return (
    <Textarea
      ref={inputRef}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={handleKeyDown}
      rows={1}
      placeholder={`${label}…`}
      aria-label={label}
      className="max-h-32 min-h-11 flex-1 resize-none rounded-xl py-2.5"
    />
  );
};

export default ChatDraftInput;
