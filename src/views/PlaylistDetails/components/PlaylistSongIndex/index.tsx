// libs
import { Pause, Play } from "lucide-react";

const PlaylistSongIndex = ({
  index,
  isActive,
  isPlaying
}: {
  index: number;
  isActive: boolean;
  isPlaying: boolean;
}) => (
  <button className="text-muted-foreground flex size-4 cursor-pointer items-center justify-center text-sm">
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

export default PlaylistSongIndex;
