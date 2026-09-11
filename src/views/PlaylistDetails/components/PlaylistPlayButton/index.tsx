// libs
import { Pause, Play } from "lucide-react";
// types
import type { IPlaylistDetails } from "@/types/common";
// hooks
import { usePlayer } from "@/hooks";

const PlaylistPlayButton = ({ playlist }: { playlist: IPlaylistDetails }) => {
  const { playQueue, togglePlay, isPlaying, currentQueueId } = usePlayer();
  const isActiveQueue = currentQueueId === playlist._id;
  const showPause = isActiveQueue && isPlaying;

  const handleClick = () => {
    if (isActiveQueue) togglePlay();
    else if (playlist.songs.length) playQueue(playlist.songs, 0, playlist._id);
  };

  return (
    <button
      onClick={handleClick}
      disabled={!playlist.songs.length}
      aria-label={showPause ? "Pause" : "Play"}
      className="bg-brand-gradient flex size-14 cursor-pointer items-center justify-center rounded-full text-white transition hover:scale-105 active:scale-95 disabled:opacity-50"
    >
      {showPause ? (
        <Pause className="size-6 fill-current" />
      ) : (
        <Play className="size-6 fill-current" />
      )}
    </button>
  );
};

export default PlaylistPlayButton;
