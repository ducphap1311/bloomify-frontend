export interface IVideoSong {
  _id?: string;
  videoId: string;
  title: string;
  author: string;
  thumbnail: string;
  duration: string;
  isLiked?: boolean;
}
