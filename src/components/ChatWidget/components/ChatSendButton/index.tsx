// libs
import { SendHorizontal } from "lucide-react";
// components
import { Button } from "@/components/ui/button";

const ChatSendButton = ({
  disabled,
  onSend
}: {
  disabled: boolean;
  onSend: () => void;
}) => (
  <Button
    type="button"
    onClick={onSend}
    disabled={disabled}
    size="icon"
    aria-label="Send message"
    className="size-11 shrink-0 cursor-pointer rounded-xl bg-blue-600 text-white hover:bg-blue-600/90 disabled:bg-blue-600"
  >
    <SendHorizontal className="size-4.5" />
  </Button>
);

export default ChatSendButton;
