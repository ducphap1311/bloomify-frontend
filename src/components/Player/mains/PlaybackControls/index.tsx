"use client";
// libs
import { useState } from "react";
import {
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward
} from "lucide-react";
// components
import ProgressBar from "../../components/ProgressBar";
// others
import { cn } from "@/lib/utils";

const PlaybackControls = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [isRepeat, setIsRepeat] = useState<boolean>(false);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-5">
        <button
          onClick={() => setIsShuffle((prev) => !prev)}
          className={cn(
            "cursor-pointer transition hover:scale-110 active:scale-95",
            isShuffle
              ? "text-green-500"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Shuffle className="size-4" />
        </button>
        <button className="text-muted-foreground hover:text-foreground cursor-pointer">
          <SkipBack className="size-5" />
        </button>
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
        <button className="text-muted-foreground hover:text-foreground cursor-pointer">
          <SkipForward className="size-5" />
        </button>
        <button
          onClick={() => setIsRepeat((prev) => !prev)}
          className={cn(
            "cursor-pointer transition hover:scale-110 active:scale-95",
            isRepeat
              ? "text-green-500"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Repeat className="size-4" />
        </button>
      </div>
      <ProgressBar />
    </div>
  );
};

export default PlaybackControls;
