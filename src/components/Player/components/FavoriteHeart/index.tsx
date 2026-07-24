"use client";
// libs
import { Heart } from "lucide-react";
import { useState } from "react";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";
import useDeleteLikedSong from "@/hooks/useDeleteLikedSong";
import useAddLikedSongs from "@/hooks/useAddLikedSong";
// others
import { cn } from "@/lib/utils";

const FavoriteHeart = () => {
  const { currentTrack } = usePlayer();
  const { mutate: addLikedSong, isPending: isAdding } = useAddLikedSongs();
  const { mutate: deleteLikedSong, isPending: isDeleting } =
    useDeleteLikedSong();

  const [isLiked, setIsLiked] = useState<boolean>(
    currentTrack?.isLiked ?? false
  );

  const toggleFavorite = () => {
    if (!currentTrack) return;

    const next = !isLiked;
    setIsLiked(next);

    if (next) {
      addLikedSong(currentTrack, {
        onError: () => setIsLiked(false)
      });
    } else {
      deleteLikedSong(currentTrack?._id as string, {
        onError: () => setIsLiked(true)
      });
    }
  };

  return (
    <button
      onClick={toggleFavorite}
      disabled={!currentTrack || isAdding || isDeleting}
      className={cn(
        "ml-2 shrink-0 cursor-pointer transition hover:scale-110 active:scale-90",
        isLiked ? "text-red-500/80" : "text-muted-foreground hover:text-red-500"
      )}
    >
      <Heart className={cn("size-5", isLiked && "fill-current")} />
    </button>
  );
};

export default FavoriteHeart;
