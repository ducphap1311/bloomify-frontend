"use client";
// libs
import { SkipForward } from "lucide-react";
// hooks
import { usePlayer } from "@/hooks";

const SkipForwardButton = () => {
  const { playNext, currentSongIndex, queue } = usePlayer();
  const disabled = currentSongIndex < 0 || currentSongIndex >= queue.length - 1;

  return (
    <button
      onClick={playNext}
      disabled={disabled}
      className="text-muted-foreground hover:text-foreground cursor-pointer p-2 disabled:cursor-not-allowed disabled:opacity-40 md:p-0"
    >
      <SkipForward className="size-5" />
    </button>
  );
};

export default SkipForwardButton;
