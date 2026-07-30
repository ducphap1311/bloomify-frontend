// types
import type { ISong } from "@/types/common";
// components
import LikeButton from "../LikeButton";

const SongDuration = ({ song }: { song: ISong }) => {
  return (
    <div className="flex items-center justify-end gap-3">
      <LikeButton song={song} />
      <span className="text-muted-foreground text-sm tabular-nums">
        {song.duration}
      </span>
    </div>
  );
};

export default SongDuration;
