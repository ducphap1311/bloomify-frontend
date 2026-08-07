"use client";
// libs
import { Shuffle } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";
import { useLikedSongs } from "@/hooks";
// others
import { cn } from "@/lib/utils";

const shuffle = (songs: ISong[]) => {
  const arr = [...songs];

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
};

const ShuffleButton = () => {
  const { playQueue, isShuffle, toggleShuffle } = usePlayer();
  const { data: likedSongs } = useLikedSongs();

  const handleShuffle = () => {
    if (!likedSongs?.length) return;

    toggleShuffle();
    playQueue(shuffle(likedSongs), 0);
  };

  return (
    <button
      onClick={handleShuffle}
      className={cn(
        "text-muted-foreground hover:text-foreground cursor-pointer transition",
        isShuffle && "text-foreground"
      )}
    >
      <Shuffle className="size-5" />
    </button>
  );
};

export default ShuffleButton;
