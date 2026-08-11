"use client";
// libs
import { Pause, Play } from "lucide-react";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";
import { useLikedSongs } from "@/hooks";

const PlayButton = () => {
  const { playQueue, isPlaying } = usePlayer();
  const { data: likedSongs } = useLikedSongs();

  const handlePlay = () => {
    if (likedSongs?.length) playQueue(likedSongs, 0);
  };

  return (
    <button
      onClick={handlePlay}
      disabled={!likedSongs?.length}
      className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-violet-600 text-white transition hover:scale-105 hover:bg-blue-500 hover:brightness-110 active:scale-95"
    >
      {isPlaying ? (
        <Pause className="size-6 fill-current" />
      ) : (
        <Play className="size-6 fill-current" />
      )}
    </button>
  );
};

export default PlayButton;
