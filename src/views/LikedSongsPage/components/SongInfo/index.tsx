// types
import type { ILikedSong } from "@/types/LikedSongs";
// components
import SongMeta from "../SongMeta";
import SongThumbnail from "../SongThumbnail";

const SongInfo = ({
  song,
  isActive,
  isPlaying
}: {
  song: ILikedSong;
  isActive: boolean;
  isPlaying: boolean;
}) => {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <SongThumbnail {...{ song, isPlaying }} />
      <SongMeta {...{ song, isActive }} />
    </div>
  );
};

export default SongInfo;
