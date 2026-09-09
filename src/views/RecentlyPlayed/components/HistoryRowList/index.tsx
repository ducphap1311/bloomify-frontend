// types
import type { IHistorySong } from "@/types/common";
// components
import HistoryRow from "../HistoryRow";
import HistoryEmpty from "../HistoryEmpty";
import SongRowSkeleton from "@/views/LikedSongs/components/SongRowSkeleton";
import LikedSongNoResults from "@/views/LikedSongs/components/LikedSongNoResults";

const SKELETON_ROWS = 4;

const HistoryRowList = ({
  songs,
  isLoading,
  query
}: {
  songs: IHistorySong[];
  isLoading: boolean;
  query: string;
}) => {
  if (isLoading) {
    return Array.from({ length: SKELETON_ROWS }, (_, index) => (
      <SongRowSkeleton key={index} />
    ));
  }

  if (!songs.length) {
    return query.trim() ? (
      <LikedSongNoResults query={query} />
    ) : (
      <HistoryEmpty />
    );
  }

  return songs.map((song, index) => (
    <HistoryRow key={song.videoId} {...{ song, index }} />
  ));
};

export default HistoryRowList;
