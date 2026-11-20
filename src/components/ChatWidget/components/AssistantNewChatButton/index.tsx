"use client";
// libs
import { SquarePen } from "lucide-react";
import { useState } from "react";
// components
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from "@/components/ui/popover";

const AssistantNewChatButton = ({
  isDisabled,
  onConfirm
}: {
  isDisabled: boolean;
  onConfirm: () => void;
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleConfirm = () => {
    onConfirm();
    setIsOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Start a new chat"
            disabled={isDisabled}
            className="size-9 shrink-0 cursor-pointer text-white hover:bg-white/15 hover:text-white"
          />
        }
      >
        <SquarePen className="size-4.5" />
      </PopoverTrigger>
      <PopoverContent align="end" className="pointer-events-auto w-64">
        <PopoverHeader>
          <PopoverTitle>Start a new chat?</PopoverTitle>
          <PopoverDescription>
            This deletes the current conversation.
          </PopoverDescription>
        </PopoverHeader>
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(false)}
            className="cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleConfirm}
            className="cursor-pointer"
          >
            New chat
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default AssistantNewChatButton;
