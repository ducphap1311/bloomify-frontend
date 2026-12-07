// types
import type { ISong } from "@/types/common";

export interface IQueueSnapshot {
  queue: ISong[];
  originalQueue: ISong[];
  currentSongIndex: number;
  currentTrack: ISong;
  currentQueueId: string | null;
  isShuffle: boolean;
}

export interface IPlayerProgress {
  currentTime: number;
  duration: number;
}

export interface IPlayerPosition extends IPlayerProgress {
  videoId: string;
}

export interface ISavedPlayerState {
  snapshot: IQueueSnapshot;
  position: IPlayerPosition | null;
}
