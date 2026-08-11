// types
import type { ISong } from "@/types/common";
// components
import LikeButton from "../LikeButton";

const SongDuration = ({ song }: { song: ISong }) => {
  return (
    <div className="flex items-center justify-end gap-3">
      <span className="opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
        <LikeButton song={song} />
      </span>
      <span className="text-muted-foreground text-sm tabular-nums">
        {song.duration}
      </span>
    </div>
  );
};

export default SongDuration;
