"use client";
// libs
import { createContext, useContext, useEffect, useRef, useState } from "react";
// types
import type { SetState } from "@/types/common";
import type { IVideo } from "@/types/Header";
// others
import { PLAYER_ELEMENT_ID } from "@/constants/common";

interface PlayerContextValue {
  currentTrack: IVideo | null;
  setCurrentTrack: SetState<IVideo | null>;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export const PlayerProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentTrack, setCurrentTrack] = useState<IVideo | null>(null);
  const playerRef = useRef<YT.Player | null>(null);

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
          onReady: () => console.log("Youtube player ready")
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

  return (
    <PlayerContext.Provider value={{ currentTrack, setCurrentTrack }}>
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
