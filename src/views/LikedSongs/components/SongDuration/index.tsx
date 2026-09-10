// types
import type { ISong } from "@/types/common";
// components
import LikeButton from "../LikeButton";

const SongDuration = ({ song }: { song: ISong }) => {
  return (
    <div className="flex items-center justify-end gap-3">
      <span className="opacity-100 transition focus-within:opacity-100 md:opacity-0 md:group-hover:opacity-100">
        <LikeButton song={song} />
      </span>
      <span className="text-muted-foreground hidden text-sm tabular-nums md:inline">
        {song.duration}
      </span>
    </div>
  );
};

export default SongDuration;
