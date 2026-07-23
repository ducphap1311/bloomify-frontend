// types
import type { ILikedSong } from "@/types/LikedSongs";
// components
import SongMeta from "../SongMeta";
import SongThumbnail from "../SongThumbnail";

const SongInfo = ({
  song,
  isActive
}: {
  song: ILikedSong;
  isActive: boolean;
}) => {
  return (
    <div className="flex items-center gap-3">
      <SongThumbnail song={song} />
      <SongMeta {...{ song, isActive }} />
    </div>
  );
};

export default SongInfo;
