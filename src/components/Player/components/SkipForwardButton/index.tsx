"use client";
// libs
import { SkipForward } from "lucide-react";
// components
import PlayerControlButton from "../PlayerControlButton";
// hooks
import { usePlayer } from "@/hooks";

const SkipForwardButton = () => {
  const { playNext, currentSongIndex, queue } = usePlayer();
  const isLastTrack = currentSongIndex >= queue.length - 1;
  const disabled = currentSongIndex < 0 || isLastTrack;

  return (
    <PlayerControlButton
      label={
        currentSongIndex < 0
          ? "Nothing playing"
          : isLastTrack
            ? "End of queue"
            : "Next"
      }
      onClick={playNext}
      disabled={disabled}
      className="text-muted-foreground hover:text-foreground p-2 md:p-0"
    >
      <SkipForward className="size-5" />
    </PlayerControlButton>
  );
};

export default SkipForwardButton;
