"use client";
// libs
import { createContext, useContext } from "react";
// types
import type { IPlayerProgress } from "@/types/Player";
// hooks
import useTrackProgress from "@/hooks/useTrackProgress";

interface IPlayerProgressValue {
  currentTime: number;
  duration: number;
  seek: (seconds: number) => void;
}

const PlayerProgressContext = createContext<IPlayerProgressValue | null>(null);

export const PlayerProgressProvider = ({
  playerRef,
  isPlaying,
  savedProgress,
  children
}: {
  playerRef: React.RefObject<YT.Player | null>;
  isPlaying: boolean;
  savedProgress: IPlayerProgress | null;
  children: React.ReactNode;
}) => {
  const progress = useTrackProgress(playerRef, isPlaying, savedProgress);

  return (
    <PlayerProgressContext.Provider value={progress}>
      {children}
    </PlayerProgressContext.Provider>
  );
};

export const usePlayerProgress = () => {
  const context = useContext(PlayerProgressContext);
  if (!context) {
    throw new Error(
      "usePlayerProgress must be used within PlayerProgressProvider"
    );
  }

  return context;
};
