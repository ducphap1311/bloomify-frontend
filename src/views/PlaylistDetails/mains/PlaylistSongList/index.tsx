// types
import type { IPlaylistDetails } from "@/types/common";
// components
import PlaylistSongRow from "../../components/PlaylistSongRow";
import PlaylistEmpty from "../../components/PlaylistEmpty";
import PlaylistNoResults from "../../components/PlaylistNoResults";
import SongRowSkeleton from "@/views/LikedSongs/components/SongRowSkeleton";
import SortableSongList from "@/components/SortableSongList";
import SortableSongRow from "@/components/SortableSongRow";
// hooks
import { useReorderPlaylistSongs } from "@/hooks";

const PlaylistSongList = ({
  playlist,
  query,
  isSearching,
  isSearchPending
}: {
  playlist: IPlaylistDetails;
  query: string;
  isSearching: boolean;
  isSearchPending: boolean;
}) => {
  const songs = playlist.songs; // server đã lọc theo q khi search
  const canReorder = !isSearching && !isSearchPending;
  const reorderSongs = useReorderPlaylistSongs(playlist._id);

  // đang chờ (debounce/fetch) mà không có gì để hiện → skeleton, đừng phán vội
  if (isSearchPending && !songs.length) {
    return (
      <div className="mt-2 flex flex-col px-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <SongRowSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!songs.length && !isSearching) return <PlaylistEmpty />;

  // chỉ kết luận "không có kết quả" khi fetch đã xong
  if (!songs.length && isSearching) return <PlaylistNoResults query={query} />;

  return (
    <SortableSongList
      ids={songs.map((s) => s.videoId)}
      onReorder={reorderSongs}
      disabled={!canReorder}
    >
      <div className="mt-2 flex flex-col px-8">
        {songs.map((song, index) => (
          <SortableSongRow
            key={song.videoId}
            id={song.videoId}
            disabled={!canReorder}
          >
            <PlaylistSongRow
              {...{
                song,
                index,
                songs,
                playlistId: playlist._id
              }}
            />
          </SortableSongRow>
        ))}
      </div>
    </SortableSongList>
  );
};

export default PlaylistSongList;
