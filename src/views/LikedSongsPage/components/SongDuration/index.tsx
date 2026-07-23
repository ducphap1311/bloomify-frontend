// components
import LikeButton from "../LikeButton";
// types
import type { IVideoSong } from "@/types/Header";

const SongDuration = ({ song }: { song: IVideoSong }) => {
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
