"use client";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";

const TrackMeta = () => {
  const { currentTrack } = usePlayer();

  return (
    <div className="flex min-w-0 flex-col">
      <span className="text-foreground truncate text-sm font-semibold">
        {currentTrack?.title ?? null}
      </span>
      <span className="text-muted-foreground truncate text-xs tracking-wide">
        {currentTrack?.author ?? ""}
      </span>
    </div>
  );
};

export default TrackMeta;
