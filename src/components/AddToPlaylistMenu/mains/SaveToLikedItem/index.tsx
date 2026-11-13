// libs
import { Heart } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// components
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
// hooks
import { useAddLikedSongs, useLikedSongs } from "@/hooks";
// others
import { cn } from "@/lib/utils";

const SaveToLikedItem = ({ song }: { song: ISong | null }) => {
  const { mutate: addLikedSong } = useAddLikedSongs();
  const { data: likedSongs } = useLikedSongs();

  if (!song) return null;

  const isLiked = likedSongs
    ? likedSongs.some((liked) => liked.videoId === song.videoId)
    : !!song.isLiked;

  return (
    <DropdownMenuItem
      onClick={() => addLikedSong(song)}
      disabled={isLiked}
      className="cursor-pointer gap-2 px-2 py-2 font-medium"
    >
      <Heart
        className={cn(
          "size-4 stroke-red-500",
          isLiked
            ? "fill-red-500/80"
            : "fill-none group-focus/dropdown-menu-item:fill-red-500/80"
        )}
      />
      {isLiked ? "Saved to Liked Songs" : "Save to Liked Songs"}
    </DropdownMenuItem>
  );
};

export default SaveToLikedItem;
