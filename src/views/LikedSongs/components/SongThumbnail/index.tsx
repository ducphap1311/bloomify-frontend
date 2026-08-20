// libs
import Image from "next/image";
// types
import type { ISong } from "@/types/common";
// components
import NowPlayingBars from "@/components/NowPlayingBars";

const SongThumbnail = ({
  song,
  isPlaying
}: {
  song: ISong;
  isPlaying: boolean;
}) => {
  return (
    <div className="relative size-10 shrink-0">
      {song.thumbnail ? (
        <Image
          src={song.thumbnail}
          alt={song.title}
          width={80}
          height={80}
          className="size-10 shrink-0 rounded object-cover"
        />
      ) : (
        <div className="bg-brand-gradient size-10 shrink-0 rounded" />
      )}
      {isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center rounded bg-black/50">
          <NowPlayingBars />
        </div>
      )}
    </div>
  );
};

export default SongThumbnail;
