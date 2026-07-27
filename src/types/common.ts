// libs
import { Dispatch, SetStateAction } from "react";

export type SetState<T> = Dispatch<SetStateAction<T>>;

export interface ISong {
  _id: string;
  videoId: string;
  title: string;
  author: string;
  thumbnail: string;
  duration: string;
  isLiked?: boolean;
  createdAt?: string;
}
