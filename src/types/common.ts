// libs
import { Dispatch, SetStateAction } from "react";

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
}

export interface IPlaylist {
  _id: string;
  name: string;
  description?: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}
