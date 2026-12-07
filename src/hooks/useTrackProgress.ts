// libs
import { useEffect, useState } from "react";
// types
import type { IPlayerProgress } from "@/types/Player";

const useTrackProgress = (
  playerRef: React.RefObject<YT.Player | null>,
  isPlaying: boolean,
  savedProgress: IPlayerProgress | null = null
) => {
  const [currentTime, setCurrentTime] = useState<number | null>(null);
  const [duration, setDuration] = useState<number | null>(null);

  useEffect(() => {
    if (!isPlaying) return;

    const id = setInterval(() => {
      const player = playerRef.current;
      if (!player) return;

      const time = player.getCurrentTime();
      const total = player.getDuration();

      setCurrentTime(Number.isFinite(time) ? time : 0);
      setDuration(Number.isFinite(total) ? total : 0);
    }, 500);

    return () => clearInterval(id);
  }, [isPlaying, playerRef]);

  const seek = (seconds: number) => {
    if (!Number.isFinite(seconds)) return;

    playerRef.current?.seekTo(seconds, true);
    setCurrentTime(seconds);
  };

  return {
    currentTime: currentTime ?? savedProgress?.currentTime ?? 0,
    duration: duration ?? savedProgress?.duration ?? 0,
    seek
  };
};

export default useTrackProgress;
