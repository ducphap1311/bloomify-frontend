"use client";
// contexts
import { usePlayer } from "@/contexts/PlayerProvider";

const useQueuePlayback = (queueId: string) => {
  const { currentQueueId, isPlaying } = usePlayer();
  const isActive = currentQueueId === queueId;

  return { isActive, isPlaying: isActive && isPlaying };
};

export default useQueuePlayback;
