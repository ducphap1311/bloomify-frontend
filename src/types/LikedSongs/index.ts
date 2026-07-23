// types
import type { IVideoSong } from "../Header";

export interface ILikedSong extends IVideoSong {
  _id: string;
  createdAt: string;
  isFavorite: boolean;
}
