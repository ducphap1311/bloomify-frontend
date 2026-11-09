"use client";
// libs
import { useState } from "react";
// components
import CustomConfirmDialog from "@/components/CustomConfirmDialog";
import ClearHistoryTrigger from "../ClearHistoryTrigger";
// hooks
import useClearHistory from "../../hooks/useClearHistory";
import useInfiniteHistory from "../../hooks/useInfiniteHistory";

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
    <CustomConfirmDialog
      open={open}
      onOpenChange={setOpen}
      trigger={<ClearHistoryTrigger />}
      title="Clear listening history?"
      description="All songs will be permanently removed from your history."
      confirmLabel="Clear"
      isPending={isPending}
      onConfirm={handleClear}
    />
  );
};

export default ClearHistoryButton;
