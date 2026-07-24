// libs
import { Pause, Play } from "lucide-react";
// types
import type { ILikedSong } from "@/types/LikedSongs";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";

const SongIndex = ({ song, index }: { song: ILikedSong; index: number }) => {
  const { currentTrack, isPlaying, togglePlay, setCurrentTrack } = usePlayer();
  const isActive = currentTrack?.videoId === song.videoId;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isActive) togglePlay();
    else setCurrentTrack(song);
  };

  return (
    <button
      onClick={handleClick}
      className="text-muted-foreground flex size-4 cursor-pointer items-center justify-center text-sm"
    >
      {isActive ? (
        isPlaying ? (
          <Pause className="size-4 fill-current" />
        ) : (
          <Play className="size-4 fill-current" />
        )
      ) : (
        <>
          <span className="group-hover:hidden">{index + 1}</span>
          <Play className="hidden size-4 fill-current group-hover:block" />
        </>
      )}
    </button>
  );
};

export default SongIndex;
