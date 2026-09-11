"use client";
// libs
import { SkipBack } from "lucide-react";
// components
import PlayerControlButton from "../PlayerControlButton";
// hooks
import { usePlayer } from "@/hooks";

const SkipBackButton = () => {
  const { playPrevious, seek, currentTime, currentSongIndex } = usePlayer();
  const disabled = currentSongIndex < 0;

  const handlePrev = () => {
    if (currentTime > 3) seek(0);
    else playPrevious();
  };

  return (
    <PlayerControlButton
      label={disabled ? "Nothing playing" : "Previous"}
      onClick={handlePrev}
      disabled={disabled}
      className="text-muted-foreground hover:text-foreground p-2 md:p-0"
    >
      <SkipBack className="size-5" />
    </PlayerControlButton>
  );
};

export default SkipBackButton;
