"use client";
// libs
import { createContext, useContext, useEffect, useRef } from "react";
// types
import type { ISong, SetState } from "@/types/common";
// hooks
import {
  useAddHistory,
  useQueue,
  useRepeat,
  useTrackProgress,
  useVolume,
  useYouTubePlayer
} from "@/hooks";

interface PlayerContextValue {
  currentTrack: ISong | null;
  setCurrentTrack: SetState<ISong | null>;
  isPlaying: boolean;
  togglePlay: () => void;
  isPlayerRepeat: boolean;
  toggleRepeat: () => void;
  volume: number;
  changeVolume: (value: number) => void;
  currentTime: number;
  duration: number;
  seek: (seconds: number) => void;
  queue: ISong[];
  currentSongIndex: number;
  isShuffle: boolean;
  playNext: () => void;
  playPrevious: () => void;
  removeFromQueue: (songId: string) => void;
  toggleShuffle: () => void;
  currentQueueId: string | null;
  playQueue: (
    songs: ISong[],
    startIndex: number,
    queueId?: string | null
  ) => void;
  startShuffled: (songs: ISong[], queueId?: string | null) => void;
}

export const PlayerContext = createContext<PlayerContextValue | null>(null);

export const PlayerProvider = ({ children }: { children: React.ReactNode }) => {
  const queueControls = useQueue();
  const repeat = useRepeat();
  const { playerRef, isPlaying, togglePlay, isPlayerReady } = useYouTubePlayer({
    videoId: queueControls.currentTrack?.videoId,
    onEnded: (player) => {
      if (repeat.isRepeatRef.current) {
        player.seekTo(0, true);
        player.playVideo();
      } else {
        queueControls.playNext();
      }
    }
  });
  const progress = useTrackProgress(playerRef, isPlaying);
  const { volume, changeVolume } = useVolume(playerRef, isPlayerReady);

  const { mutate: addHistory } = useAddHistory();
  const lastRecordedVideoIdRef = useRef<string | null>(null);

  useEffect(() => {
    const track = queueControls.currentTrack;
    if (!isPlaying || !track) return;
    if (lastRecordedVideoIdRef.current === track.videoId) return;

    lastRecordedVideoIdRef.current = track.videoId;
    addHistory(track);
  }, [isPlaying, queueControls.currentTrack, addHistory]);

  return (
    <PlayerContext.Provider
      value={{
        ...queueControls,
        isPlaying,
        togglePlay,
        isPlayerRepeat: repeat.isPlayerRepeat,
        toggleRepeat: repeat.toggleRepeat,
        volume,
        changeVolume,
        ...progress
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error("usePlayer must be used within PlayerProvider");
  }

  return context;
};
