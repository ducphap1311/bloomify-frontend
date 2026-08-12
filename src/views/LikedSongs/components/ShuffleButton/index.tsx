"use client";
// libs
import { Shuffle } from "lucide-react";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";
import { useLikedSongs } from "@/hooks";
// others
import { cn } from "@/lib/utils";
import CONSTANTS from "@/constants";

const { LIKED_QUEUE_ID } = CONSTANTS;

const ShuffleButton = () => {
  const { isShuffle, toggleShuffle, startShuffled, currentQueueId } =
    usePlayer();
  const { data: likedSongs } = useLikedSongs();

  const handleShuffle = () => {
    if (!likedSongs?.length) return;

    if (currentQueueId === LIKED_QUEUE_ID) {
      toggleShuffle();
    } else {
      startShuffled(likedSongs, LIKED_QUEUE_ID);
    }
  };

  return (
    <button
      onClick={handleShuffle}
      disabled={!likedSongs?.length}
      aria-pressed={isShuffle}
      className={cn(
        "relative cursor-pointer transition disabled:opacity-50",
        isShuffle
          ? "text-blue-500"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Shuffle className="size-5" />
    </button>
  );
};

export default ShuffleButton;
