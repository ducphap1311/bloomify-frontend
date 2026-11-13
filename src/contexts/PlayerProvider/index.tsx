"use client";
// libs
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef
} from "react";
// types
import type { ISong, SetState } from "@/types/common";
// components
import { PlayerProgressProvider } from "@/contexts/PlayerProgressProvider";
// hooks
import {
  useAddHistory,
  useQueue,
  useRepeat,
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
  getCurrentTime: () => number;
  seekTo: (seconds: number) => void;
  queue: ISong[];
  currentSongIndex: number;
  isShuffle: boolean;
  playNext: () => void;
  playPrevious: () => void;
  removeFromQueue: (songId: string) => void;
  addToQueue: (song: ISong) => void;
  reorderQueue: (songs: ISong[]) => void;
  toggleShuffle: () => void;
  currentQueueId: string | null;
  playQueue: (
    songs: ISong[],
    startIndex: number,
    queueId?: string | null
  ) => void;
  startShuffled: (songs: ISong[], queueId?: string | null) => void;
  resetRecordedTrack: () => void;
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
  const { volume, changeVolume } = useVolume(playerRef, isPlayerReady);
  const { mutate: addHistory } = useAddHistory();
  const lastRecordedVideoIdRef = useRef<string | null>(null);

  const getCurrentTime = useCallback(() => {
    const time = playerRef.current?.getCurrentTime();
    return Number.isFinite(time) ? (time as number) : 0;
  }, [playerRef]);

  const seekTo = useCallback(
    (seconds: number) => {
      if (!Number.isFinite(seconds)) return;
      playerRef.current?.seekTo(seconds, true);
    },
    [playerRef]
  );

  const playQueue: PlayerContextValue["playQueue"] = (
    songs,
    startIndex = 0,
    queueId = null
  ) => {
    const isSameTrack =
      songs[startIndex]?.videoId === queueControls.currentTrack?.videoId;

    queueControls.playQueue(songs, startIndex, queueId);

    if (!isSameTrack) return;

    playerRef.current?.seekTo(0, true);
    playerRef.current?.playVideo();
  };

  const resetRecordedTrack = useCallback(() => {
    lastRecordedVideoIdRef.current = null;
  }, []);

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
        playQueue,
        resetRecordedTrack,
        isPlaying,
        togglePlay,
        isPlayerRepeat: repeat.isPlayerRepeat,
        toggleRepeat: repeat.toggleRepeat,
        volume,
        changeVolume,
        getCurrentTime,
        seekTo
      }}
    >
      <PlayerProgressProvider playerRef={playerRef} isPlaying={isPlaying}>
        {children}
      </PlayerProgressProvider>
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
