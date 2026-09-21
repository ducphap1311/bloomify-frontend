// libs
import { X } from "lucide-react";
// components
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";

const ChatCloseButton = () => (
  <DialogClose
    render={
      <Button
        variant="ghost"
        size="icon"
        aria-label="Close support chat"
        className="size-9 shrink-0 cursor-pointer text-white hover:bg-white/15 hover:text-white"
      />
    }
  >
    <X className="size-5" />
  </DialogClose>
);

export default ChatCloseButton;
