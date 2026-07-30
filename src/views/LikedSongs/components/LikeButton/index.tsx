"use client";
// libs
import { Heart } from "lucide-react";
import { useState } from "react";
// types
import type { ISong } from "@/types/common";
// hooks
import useAddLikedSongs from "@/hooks/useAddLikedSong";
import useDeleteLikedSong from "@/hooks/useDeleteLikedSong";
// others
import { cn } from "@/lib/utils";

const LikeButton = ({ song }: { song: ISong }) => {
  const [isLiked, setIsLiked] = useState<boolean>(true);
  const { mutate: addLikedSong } = useAddLikedSongs();
  const { mutate: deleteLikedSong } = useDeleteLikedSong();

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !isLiked;
    setIsLiked(next);

    if (next) {
      addLikedSong(song, { onError: () => setIsLiked(false) });
    } else {
      deleteLikedSong(song._id, { onError: () => setIsLiked(true) });
    }
  };

  return (
    <button
      onClick={toggle}
      className={cn(
        "cursor-pointer transition",
        isLiked
          ? "text-red-500/80"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      <Heart className={cn("size-4", isLiked && "fill-current")} />
    </button>
  );
};

export default LikeButton;
