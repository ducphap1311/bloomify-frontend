"use client";
// libs
import { Heart } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// hooks
import { useDeleteLikedSong } from "@/hooks";
// others

const LikeButton = ({ song }: { song: ISong }) => {
  const { mutate: deleteLikedSong } = useDeleteLikedSong();

  const handleUnlike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (song._id) deleteLikedSong(song._id);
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
