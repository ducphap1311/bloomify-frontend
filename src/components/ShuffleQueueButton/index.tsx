"use client";
// libs
import { Shuffle } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";
// others
import { cn } from "@/lib/utils";

const ShuffleQueueButton = ({
  songs,
  queueId
}: {
  songs: ISong[];
  queueId: string;
}) => {
  const { isShuffle, toggleShuffle, startShuffled, currentQueueId } =
    usePlayer();
  const isActive = isShuffle && currentQueueId === queueId;

  const handleShuffle = () => {
    if (!songs.length) return;

    if (currentQueueId === queueId) toggleShuffle();
    else startShuffled(songs, queueId);
  };

  return (
    <button
      onClick={handleShuffle}
      disabled={!songs.length}
      aria-pressed={isActive}
      title={isActive ? "Disable shuffle" : "Enable shuffle"}
      className={cn(
        "relative cursor-pointer transition disabled:opacity-50",
        isActive
          ? "text-blue-500"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Shuffle className="size-5" />
      {isActive && (
        <span className="absolute -bottom-2 left-1/2 size-1 -translate-x-1/2 rounded-full bg-blue-500" />
      )}
    </button>
  );
};

export default ShuffleQueueButton;
