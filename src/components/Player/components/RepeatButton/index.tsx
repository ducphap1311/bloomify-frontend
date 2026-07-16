"use client";
// libs
import { Repeat } from "lucide-react";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";
// others
import { cn } from "@/lib/utils";

const RepeatButton = () => {
  const { isPlayerRepeat, toggleRepeat } = usePlayer();

  return (
    <button
      onClick={toggleRepeat}
      className={cn(
        "cursor-pointer transition hover:scale-110 active:scale-95",
        isPlayerRepeat
          ? "text-green-500"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Repeat className="size-4" />
    </button>
  );
};

export default RepeatButton;
