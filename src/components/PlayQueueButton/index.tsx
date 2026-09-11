"use client";
// libs
import { Pause, Play } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// hooks
import { usePlayer } from "@/hooks";

const PlayQueueButton = ({
  songs,
  queueId
}: {
  songs: ISong[];
  queueId: string;
}) => {
  const { playQueue, togglePlay, isPlaying, currentQueueId } = usePlayer();
  const isActiveQueue = currentQueueId === queueId;
  const showPause = isActiveQueue && isPlaying;

  const handleClick = () => {
    if (isActiveQueue) togglePlay();
    else if (songs?.length) playQueue(songs, 0, queueId);
  };

  return (
    <button
      onClick={handleClick}
      disabled={!songs.length}
      aria-label={showPause ? "Pause" : "Play"}
      className="bg-brand-gradient flex size-11 cursor-pointer items-center justify-center rounded-full text-white transition hover:scale-105 active:scale-95 disabled:opacity-50"
    >
      {showPause ? (
        <Pause className="size-6 fill-current" />
      ) : (
        <Play className="size-6 fill-current" />
      )}
    </button>
  );
};

export default PlayQueueButton;
