"use client";
// components
import LikedSongRow from "../LikedSongRow";
import SongRowSkeleton from "../SongRowSkeleton";
import LikedSongsError from "../LikedSongsError";
import LikedSongEmpty from "../LikedSongEmpty";
import LikedSongNoResults from "../LikedSongNoResults";
import SortableSongList from "@/components/SortableSongList";
import SortableSongRow from "@/components/SortableSongRow";
// hooks
import { useLikedSongsFilter } from "@/contexts/LikedSongFilterProvider";

const LikedSongsList = () => {
  const {
    visibleSongs,
    songs,
    isLoading,
    isSearchPending,
    isError,
    refetch,
    query,
    isSearching,
    canReorder,
    reorderSongs
  } = useLikedSongsFilter();

  // load lần đầu, hoặc đang chờ (debounce/fetch) mà không có gì để hiện
  if (isLoading || (isSearchPending && !visibleSongs.length)) {
    return (
      <div className="mt-2 flex flex-col">
        {Array.from({ length: 3 }).map((_, i) => (
          <SongRowSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return <LikedSongsError onRetry={() => refetch()} />;
  }

  if (!songs?.length && !isSearching) {
    return <LikedSongEmpty />;
  }

  // chỉ được kết luận "không có kết quả" khi fetch ĐÃ xong
  if (!visibleSongs.length && isSearching) {
    return <LikedSongNoResults query={query} />;
  }

  return (
    <SortableSongList
      ids={visibleSongs.map((s) => s.videoId)}
      onReorder={reorderSongs}
      disabled={!canReorder}
    >
      <div className="mt-2 flex flex-col">
        {visibleSongs.map((song, index) => (
          <SortableSongRow
            key={song.videoId}
            id={song.videoId}
            disabled={!canReorder}
          >
            <LikedSongRow {...{ song, index, songs: visibleSongs }} />
          </SortableSongRow>
        ))}
      </div>
    </SortableSongList>
  );
};

export default LikedSongsList;
