// components
import LikeButton from "../LikeButton";
// types
import type { ILikedSong } from "@/types/LikedSongs";

const SongDuration = ({ song }: { song: ILikedSong }) => {
  return (
    <div className="flex items-center justify-end gap-3">
      <LikeButton />
      <span className="text-muted-foreground text-sm tabular-nums">
        {song.duration}
      </span>
    </div>
  );
};

export default SongDuration;
