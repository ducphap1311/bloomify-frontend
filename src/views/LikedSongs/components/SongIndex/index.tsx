// libs
import { Pause, Play } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// hooks
import { usePlayer } from "@/hooks";
// others
import CONSTANTS from "@/constants";

const { LIKED_QUEUE_ID } = CONSTANTS;

const SongIndex = ({
  song,
  index,
  songs
}: {
  song: ISong;
  index: number;
  songs: ISong[];
}) => {
  const { currentTrack, isPlaying, togglePlay, playQueue, currentQueueId } =
    usePlayer();
  const isActive =
    currentTrack?._id === song._id && currentQueueId === LIKED_QUEUE_ID;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isActive) togglePlay();
    else playQueue(songs, index, LIKED_QUEUE_ID);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={
        isActive ? (isPlaying ? "Pause" : "Play") : `Play ${song.title}`
      }
      className="text-muted-foreground hidden size-4 cursor-pointer items-center justify-center text-sm md:flex"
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
