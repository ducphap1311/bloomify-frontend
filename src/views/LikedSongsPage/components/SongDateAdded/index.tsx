// types
import type { ILikedSong } from "@/types/LikedSongs";

const SongDateAdded = ({ song }: { song: ILikedSong }) => {
  return (
    <span className="text-muted-foreground truncate text-sm">
      {new Date(song.createdAt).toLocaleDateString()}
    </span>
  );
};

export default SongDateAdded;
