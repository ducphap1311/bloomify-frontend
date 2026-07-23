// libs
import Image from "next/image";
// types
import type { ILikedSong } from "@/types/LikedSongs";

const SongThumbnail = ({ song }: { song: ILikedSong }) => {
  return song.thumbnail ? (
    <Image
      src={song.thumbnail}
      alt={song.title}
      width={80}
      height={80}
      className="size-10 shrink-0 rounded object-cover"
    />
  ) : (
    <div className="size-10 shrink-0 rounded bg-linear-to-br from-blue-500 to-violet-600" />
  );
};

export default SongThumbnail;
