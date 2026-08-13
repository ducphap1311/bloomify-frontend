"use client";
// libs
import { SkipBack } from "lucide-react";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";

const SkipBackButton = () => {
  const { playPrevious, seek, currentTime, currentSongIndex } = usePlayer();
  const disabled = currentSongIndex < 0;

  const handlePrev = () => {
    if (currentTime > 3) seek(0);
    else playPrevious();
  };

  return (
    <button
      onClick={handlePrev}
      disabled={disabled}
      className="text-muted-foreground hover:text-foreground cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
    >
      <SkipBack className="size-5" />
    </button>
  );
};

export default SkipBackButton;
