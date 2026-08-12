"use client";
// libs
import { createContext, useContext, useEffect, useRef, useState } from "react";
// types
import type { ISong, SetState } from "@/types/common";
// others
import CONSTANTS from "@/constants";
import { shuffle } from "@/utils";

const { PLAYER_ELEMENT_ID } = CONSTANTS;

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
  const [currentTrack, setCurrentTrack] = useState<ISong | null>(null);
  const playerRef = useRef<YT.Player | null>(null);
  const [isPlayerReady, setIsPlayerReady] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPlayerRepeat, setIsPlayerRepeat] = useState<boolean>(false);
  const isRepeatPlayerRef = useRef(isPlayerRepeat);
  const [volume, setVolume] = useState<number>(75);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [queue, setQueue] = useState<ISong[]>([]);
  const [currentSongIndex, setCurrentSongIndex] = useState<number>(-1);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const queueRef = useRef(queue);
  const songIndexRef = useRef(currentSongIndex);
  const [currentQueueId, setCurrentQueueId] = useState<string | null>(null);
  const [originalQueue, setOriginalQueue] = useState<ISong[]>([]);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    songIndexRef.current = currentSongIndex;
  }, [currentSongIndex]);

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
  }, [isPlaying]);

  const seek = (seconds: number) => {
    if (!Number.isFinite(seconds)) return;

    playerRef.current?.seekTo(seconds, true);
    setCurrentTime(seconds);
  };

  useEffect(() => {
    const createPlayer = () => {
      playerRef.current = new window.YT.Player(PLAYER_ELEMENT_ID, {
        height: "100%",
        width: "100%",
        playerVars: {
          playsinline: 1,
          controls: 0,
          origin: window.location.origin
        },
        events: {
          onReady: () => {
            setIsPlayerReady(true);
            playerRef.current?.setVolume(75);
          },
          onStateChange: (event) => {
            setIsPlaying(
              event.data === window.YT.PlayerState.PLAYING ||
                event.data === window.YT.PlayerState.BUFFERING
            );

            if (event.data === window.YT.PlayerState.ENDED) {
              if (isRepeatPlayerRef.current) {
                event.target.seekTo(0);
                event.target.playVideo();
              } else {
                const next = songIndexRef.current + 1;
                if (next < queueRef.current.length) {
                  setCurrentSongIndex(next);
                  setCurrentTrack(queueRef.current[next]);
                }
              }
            }
          }
        }
      });
    };

    if (window.YT?.Player) createPlayer();
    else window.onYouTubeIframeAPIReady = createPlayer;

    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (isPlayerReady && currentTrack) {
      playerRef.current?.loadVideoById(currentTrack.videoId);
    }
  }, [isPlayerReady, currentTrack]);

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player) return;

    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  };

  useEffect(() => {
    isRepeatPlayerRef.current = isPlayerRepeat;
  }, [isPlayerRepeat]);

  const toggleRepeat = () => setIsPlayerRepeat((prev) => !prev);

  const changeVolume = (value: number) => {
    playerRef.current?.setVolume(value);
    setVolume(value);
  };

  const playQueue = (
    songs: ISong[],
    startIndex = 0,
    queueId: string | null = null
  ) => {
    if (!songs.length) return;

    setQueue(songs);
    setCurrentSongIndex(startIndex);
    setCurrentTrack(songs[startIndex]);
    setCurrentQueueId(queueId);
    setOriginalQueue(songs);
    setIsShuffle(false);
  };

  const playNext = () => {
    const next = songIndexRef.current + 1;
    if (next < queueRef.current.length) {
      setCurrentSongIndex(next);
      setCurrentTrack(queueRef.current[next]);
    }
  };

  const playPrevious = () => {
    const prev = songIndexRef.current - 1;
    if (prev >= 0) {
      setCurrentSongIndex(prev);
      setCurrentTrack(queueRef.current[prev]);
    }
  };

  const toggleShuffle = () => {
    const next = !isShuffle;
    setIsShuffle((prev) => !prev);

    if (!currentTrack) return;

    if (next) {
      const rest = originalQueue.filter((s) => s._id !== currentTrack._id);
      setQueue([currentTrack, ...shuffle(rest)]);
      setCurrentSongIndex(0);
    } else {
      const idx = originalQueue.findIndex((s) => s._id === currentTrack._id);
      setQueue(originalQueue);
      setCurrentSongIndex(idx >= 0 ? idx : 0);
    }
  };

  const startShuffled = (songs: ISong[], queueId: string | null = null) => {
    if (!songs.length) return;

    const start = Math.floor(Math.random() * songs.length);
    const first = songs[start];
    const rest = songs.filter((_, i) => i !== start);

    setOriginalQueue(songs);
    setQueue([first, ...shuffle(rest)]);
    setCurrentSongIndex(0);
    setCurrentTrack(first);
    setCurrentQueueId(queueId);
    setIsShuffle(true);
  };

  return (
    <PlayerContext.Provider
      value={{
        currentTrack,
        setCurrentTrack,
        isPlaying,
        togglePlay,
        isPlayerRepeat,
        toggleRepeat,
        volume,
        changeVolume,
        currentTime,
        duration,
        seek,
        queue,
        currentSongIndex,
        isShuffle,
        playQueue,
        playNext,
        playPrevious,
        toggleShuffle,
        currentQueueId,
        startShuffled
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
