"use client";
// libs
import { Pause, Play } from "lucide-react";
// hooks
import { usePlayer } from "@/hooks";

const PlayBackButton = () => {
  const { isPlaying, togglePlay } = usePlayer();

  return (
    <button
      onClick={togglePlay}
      className="bg-primary text-primary-foreground hover:bg-primary/90 flex size-10 cursor-pointer items-center justify-center rounded-full transition hover:scale-105 active:scale-95 md:size-9"
    >
      {isPlaying ? (
        <Pause className="size-4 fill-current" />
      ) : (
        <Play className="size-4 fill-current" />
      )}
    </button>
  );
};

export default PlayBackButton;
