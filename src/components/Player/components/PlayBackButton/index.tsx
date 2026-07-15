"use client";
import { useState } from "react";
import { Pause, Play } from "lucide-react";

const PlayBackButton = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  return (
    <button
      onClick={() => setIsPlaying((prev) => !prev)}
      className="bg-primary text-primary-foreground hover:bg-primary/90 flex size-9 cursor-pointer items-center justify-center rounded-full transition hover:scale-105 active:scale-95"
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
