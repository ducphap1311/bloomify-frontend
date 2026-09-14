"use client";
// libs
import { Heart } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// hooks
import { useDeleteLikedSong, usePlayer } from "@/hooks";
// others
import CONSTANTS from "@/constants";

const { LIKED_QUEUE_ID } = CONSTANTS;

const LikeButton = ({ song }: { song: ISong }) => {
  const { mutate: deleteLikedSong } = useDeleteLikedSong();
  const { currentQueueId, removeFromQueue } = usePlayer();

  const handleUnlike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!song._id) return;

    const songId = song._id;

    deleteLikedSong(songId, {
      onSuccess: () => {
        if (currentQueueId === LIKED_QUEUE_ID) removeFromQueue(songId);
      }
    });
  };

  return (
    <button
      onClick={handleUnlike}
      aria-label="Remove from Liked Songs"
      className="cursor-pointer p-1.5 text-red-500/80 transition hover:text-red-500 md:p-0"
    >
      <Heart className="size-4 fill-current" />
    </button>
  );
};

export default LikeButton;
