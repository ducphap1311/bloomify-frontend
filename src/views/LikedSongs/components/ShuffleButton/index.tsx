"use client";
// libs
import { Shuffle } from "lucide-react";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";
import { useLikedSongsFilter } from "@/contexts/LikedSongFilterProvider";
// others
import { cn } from "@/lib/utils";
import CONSTANTS from "@/constants";

const { LIKED_QUEUE_ID } = CONSTANTS;

const ShuffleButton = () => {
  const { isShuffle, toggleShuffle, startShuffled, currentQueueId } =
    usePlayer();
  const { visibleSongs } = useLikedSongsFilter();

  const handleShuffle = () => {
    if (!visibleSongs?.length) return;

    if (currentQueueId === LIKED_QUEUE_ID) {
      toggleShuffle();
    } else {
      startShuffled(visibleSongs, LIKED_QUEUE_ID);
    }
  };

  return (
    <button
      onClick={handleShuffle}
      disabled={!visibleSongs?.length}
      aria-pressed={isShuffle}
      className={cn(
        "relative cursor-pointer transition disabled:opacity-50",
        isShuffle
          ? "text-blue-500"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Shuffle className="size-5" />
      {isShuffle && (
        <span className="absolute -bottom-2 left-1/2 size-1 -translate-x-1/2 rounded-full bg-blue-500" />
      )}
    </button>
  );
};

export default ShuffleButton;
