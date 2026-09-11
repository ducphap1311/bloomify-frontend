// libs
import { Pause, Play } from "lucide-react";

const PlaylistSongIndex = ({
  index,
  isActive,
  isPlaying,
  title
}: {
  index: number;
  isActive: boolean;
  isPlaying: boolean;
  title: string;
}) => (
  <button
    type="button"
    aria-label={isActive ? (isPlaying ? "Pause" : "Play") : `Play ${title}`}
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

export default PlaylistSongIndex;
