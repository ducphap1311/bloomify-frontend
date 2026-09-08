// libs
import { Heart } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// components
import {
  DropdownMenuItem,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
// hooks
import { useAddLikedSongs } from "@/hooks";

const SaveToLikedItem = ({ song }: { song: ISong | null }) => {
  const { mutate: addLikedSong } = useAddLikedSongs();

  if (!song || song.isLiked) return null;

  return (
    <>
      <DropdownMenuItem
        onClick={() => addLikedSong(song)}
        className="cursor-pointer gap-2 px-2 py-2 font-medium"
      >
        <Heart className="size-4 fill-none stroke-red-500 group-focus/dropdown-menu-item:fill-red-500/80" />
        Save to Liked Songs
      </DropdownMenuItem>
      <DropdownMenuSeparator />
    </>
  );
};

export default SaveToLikedItem;
