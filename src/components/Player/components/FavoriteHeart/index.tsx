"use client";
// libs
import { Heart } from "lucide-react";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";
import { useAddLikedSongs, useDeleteLikedSong, useLikedSongs } from "@/hooks";
// others
import { cn } from "@/lib/utils";

const FavoriteHeart = () => {
  const { currentTrack } = usePlayer();
  const { data: likedSongs = [] } = useLikedSongs();
  const { mutate: addLikedSong, isPending: isAdding } = useAddLikedSongs();
  const { mutate: deleteLikedSong, isPending: isDeleting } =
    useDeleteLikedSong();

  const liked = likedSongs.find((s) => s.videoId === currentTrack?.videoId);
  const isLiked = Boolean(liked);

  const toggleFavorite = () => {
    if (!currentTrack) return;

    if (!isLiked) {
      addLikedSong(currentTrack);
    } else if (liked?._id) {
      deleteLikedSong(liked._id);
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
