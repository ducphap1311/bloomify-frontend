// libs
import { Dispatch, SetStateAction } from "react";
// types
import type { TPlan } from "./Billing";

export type SetState<T> = Dispatch<SetStateAction<T>>;

export interface ISong {
  _id: string | null;
  videoId: string;
  title: string;
  author: string;
  thumbnail: string;
  duration: string;
  isLiked?: boolean;
  createdAt?: string;
  likedAt?: string;
  position?: number;
}

export interface IPlaylistSearchSong extends ISong {
  isInPlaylist: boolean;
}

export interface IAddSongResult extends ISong {
  isInPlaylist?: boolean;
}

export interface IHistorySong extends ISong {
  playedAt: string;
  playCount: number;
}

export interface IUserProfile {
  email: string;
  username: string;
  avatarUrl?: string | null;
  plan: TPlan;
  createdAt?: string;
  googleLinked?: boolean;
}

export interface IHistoryPage {
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  songs: IHistorySong[];
}

export interface IPlaylist {
  _id: string;
  name: string;
  description?: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  songCount: number;
}

export interface IPlaylistSong extends ISong {
  position: number;
}

export interface IPlaylistDetails {
  _id: string;
  name: string;
  description?: string;
  songCount: number;
  songs: IPlaylistSong[];
}
