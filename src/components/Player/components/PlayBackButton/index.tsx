"use client";
// libs
import { Pause, Play } from "lucide-react";
// components
import PlayerControlButton from "../PlayerControlButton";
// hooks
import { usePlayer } from "@/hooks";

const PlayBackButton = () => {
  const { isPlaying, togglePlay } = usePlayer();

  return (
    <PlayerControlButton
      label={isPlaying ? "Pause" : "Play"}
      onClick={togglePlay}
      className="bg-primary text-primary-foreground hover:bg-primary/90 flex size-10 items-center justify-center rounded-full transition hover:scale-105 active:scale-95 md:size-9"
    >
      {isPlaying ? (
        <Pause className="size-4 fill-current" />
      ) : (
        <Play className="size-4 fill-current" />
      )}
    </PlayerControlButton>
  );
};

export default PlayBackButton;
