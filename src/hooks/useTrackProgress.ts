// libs
import { useEffect, useState } from "react";

const useTrackProgress = (
  playerRef: React.RefObject<YT.Player | null>,
  isPlaying: boolean
) => {
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);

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

  return { currentTime, duration, seek };
};

export default useTrackProgress;
