// libs
import { useEffect, useState } from "react";
// others
import CONSTANTS from "@/constants";

const { DEFAULT_VOLUME } = CONSTANTS;

const useVolume = (
  playerRef: React.RefObject<YT.Player | null>,
  isPlayerReady: boolean
) => {
  const [volume, setVolume] = useState<number>(DEFAULT_VOLUME);

  useEffect(() => {
    if (isPlayerReady) playerRef.current?.setVolume(volume);
  }, [isPlayerReady, volume, playerRef]);

  const changeVolume = (value: number) => {
    playerRef.current?.setVolume(value);
    setVolume(value);
  };

  return { volume, changeVolume };
};

export default useVolume;
