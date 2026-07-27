// types
import type { ISong } from "@/types/common";

const SongDateAdded = ({ song }: { song: ISong }) => {
  return (
    <span className="text-muted-foreground truncate text-sm">
      {new Date(song.createdAt as string).toLocaleDateString()}
    </span>
  );
};

export default SongDateAdded;
