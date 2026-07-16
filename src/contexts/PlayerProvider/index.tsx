"use client";
// libs
import { createContext, useContext, useEffect, useRef, useState } from "react";
// types
import type { SetState } from "@/types/common";
import type { IVideo } from "@/types/Header";
// others
import CONSTANTS from "@/constants";

const { PLAYER_ELEMENT_ID } = CONSTANTS;

interface PlayerContextValue {
  currentTrack: IVideo | null;
  setCurrentTrack: SetState<IVideo | null>;
  isPlaying: boolean;
  togglePlay: () => void;
  isPlayerRepeat: boolean;
  toggleRepeat: () => void;
  volume: number;
  changeVolume: (value: number) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export const PlayerProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentTrack, setCurrentTrack] = useState<IVideo | null>(null);
  const playerRef = useRef<YT.Player | null>(null);
  const [isPlayerReady, setIsPlayerReady] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPlayerRepeat, setIsPlayerRepeat] = useState<boolean>(false);
  const isRepeatPlayerRef = useRef(isPlayerRepeat);
  const [volume, setVolume] = useState<number>(75);

  useEffect(() => {
    const createPlayer = () => {
      playerRef.current = new window.YT.Player(PLAYER_ELEMENT_ID, {
        height: "270",
        width: "480",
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
            setIsPlaying(event.data === window.YT.PlayerState.PLAYING);

            if (
              event.data === window.YT.PlayerState.ENDED &&
              isRepeatPlayerRef.current
            ) {
              event.target.seekTo(0);
              event.target.playVideo();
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
      playerRef.current?.loadVideoById(currentTrack.id);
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
        changeVolume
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
