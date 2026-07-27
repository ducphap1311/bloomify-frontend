// types
import type { ISong } from "@/types/common";
// components
import SongMeta from "../SongMeta";
import SongThumbnail from "../SongThumbnail";

const SongInfo = ({
  song,
  isActive,
  isPlaying
}: {
  song: ISong;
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
