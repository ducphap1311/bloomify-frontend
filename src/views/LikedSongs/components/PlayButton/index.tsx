"use client";
// libs
import { Pause, Play } from "lucide-react";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";
import { useLikedSongsFilter } from "@/contexts/LikedSongFilterProvider";
// others
import CONSTANTS from "@/constants";

const { LIKED_QUEUE_ID } = CONSTANTS;

const PlayButton = () => {
  const { playQueue, isPlaying, currentQueueId, togglePlay } = usePlayer();
  const { visibleSongs } = useLikedSongsFilter();

  const isActiveQueue = currentQueueId === LIKED_QUEUE_ID;
  const showPause = isActiveQueue && isPlaying;

  const handleClick = () => {
    if (isActiveQueue) {
      togglePlay();
    } else if (visibleSongs?.length) playQueue(visibleSongs, 0, LIKED_QUEUE_ID);
  };

  return (
    <button
      onClick={handleClick}
      disabled={!visibleSongs?.length}
      className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-violet-600 text-white transition hover:scale-105 hover:bg-blue-500 hover:brightness-110 active:scale-95"
    >
      {showPause ? (
        <Pause className="size-6 fill-current" />
      ) : (
        <Play className="size-6 fill-current" />
      )}
    </button>
  );
};

export default PlayButton;
