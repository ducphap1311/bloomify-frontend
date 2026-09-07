"use client";
// libs
import { useState } from "react";
import { Trash2 } from "lucide-react";
// components
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
// hooks
import { useClearHistory, useInfiniteHistory } from "@/hooks";

const ClearHistoryButton = () => {
  const [open, setOpen] = useState<boolean>(false);
  const { data } = useInfiniteHistory();
  const total = data?.pages[data.pages.length - 1]?.total ?? 0;
  const { mutate: clearHistory, isPending } = useClearHistory();

  const handleClear = () => {
    clearHistory(undefined, {
      onSuccess: () => setOpen(false)
    });
  };

  if (!total) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="outline" className="cursor-pointer rounded-lg" />
        }
      >
        <Trash2 className="size-4" />
        Clear history
      </DialogTrigger>
      <DialogContent className="gap-4 p-6 sm:max-w-md">
        <DialogHeader className="gap-1.5">
          <DialogTitle className="text-xl font-medium">
            Clear listening history?
          </DialogTitle>
          <DialogDescription>
            All songs will be permanently removed from your history.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-2 pt-1">
          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                className="cursor-pointer"
              />
            }
          >
            Cancel
          </DialogClose>
          <Button
            variant="destructive"
            loading={isPending}
            onClick={handleClear}
            className="cursor-pointer"
          >
            Clear
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ClearHistoryButton;
