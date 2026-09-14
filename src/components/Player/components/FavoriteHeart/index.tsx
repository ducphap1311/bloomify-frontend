"use client";
// libs
import { Heart } from "lucide-react";
// components
import PlayerControlButton from "../PlayerControlButton";
// hooks
import {
  useAddLikedSongs,
  useDeleteLikedSong,
  useLikedSongs,
  usePlayer
} from "@/hooks";
// others
import { cn } from "@/lib/utils";
import CONSTANTS from "@/constants";

const { LIKED_QUEUE_ID } = CONSTANTS;

const FavoriteHeart = () => {
  const { currentTrack, currentQueueId, removeFromQueue } = usePlayer();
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
      const songId = liked._id;

      deleteLikedSong(songId, {
        onSuccess: () => {
          if (currentQueueId === LIKED_QUEUE_ID) removeFromQueue(songId);
        }
      });
    }
  };

  return (
    <PlayerControlButton
      label={
        !currentTrack
          ? "Nothing playing"
          : isLiked
            ? "Remove from Liked Songs"
            : "Save to Liked Songs"
      }
      pressed={isLiked}
      onClick={toggleFavorite}
      disabled={!currentTrack || isAdding || isDeleting}
      className={cn(
        "ml-1 shrink-0 p-1.5 transition hover:scale-110 active:scale-90 md:ml-2 md:p-0",
        isLiked ? "text-red-500/80" : "text-muted-foreground hover:text-red-500"
      )}
    >
      <Heart className={cn("size-5", isLiked && "fill-current")} />
    </PlayerControlButton>
  );
};

export default FavoriteHeart;
