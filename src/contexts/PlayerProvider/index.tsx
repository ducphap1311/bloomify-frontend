// libs
import { createContext, useContext, useState } from "react";
// types
import type { SetState } from "@/types/common";
import { IVideo } from "@/types/Header";

interface PlayerContextValue {
  currentTrack: IVideo | null;
  setCurrentTrack: SetState<IVideo | null>;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export const PlayerProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentTrack, setCurrentTrack] = useState<IVideo | null>(null);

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
