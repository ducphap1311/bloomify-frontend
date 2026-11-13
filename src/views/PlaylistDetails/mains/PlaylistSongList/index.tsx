// types
import type { IPlaylistDetails } from "@/types/common";
// components
import PlaylistSongRow from "../../components/PlaylistSongRow";
import PlaylistEmpty from "../../components/PlaylistEmpty";
import PlaylistNoResults from "../../components/PlaylistNoResults";
import SongRowSkeletonList from "@/components/SongRowSkeletonList";
import SortableSongList from "@/components/SortableSongList";
import SortableSongRow from "@/components/SortableSongRow";
// hooks
import useReorderPlaylistSongs from "../../hooks/useReorderPlaylistSongs";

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
  const songs = playlist.songs;
  const canReorder = !isSearching && !isSearchPending;
  const reorderSongs = useReorderPlaylistSongs(playlist._id);

  if (isSearchPending && !songs.length) {
    return (
      <SongRowSkeletonList className="mt-2 flex flex-col px-4 md:px-6 lg:px-8" />
    );
  }

  if (!songs.length && !isSearching) return <PlaylistEmpty />;

  if (!songs.length && isSearching) return <PlaylistNoResults query={query} />;

  return (
    <SortableSongList
      ids={songs.map((s) => s.videoId)}
      getItemLabel={(id) => songs.find((s) => s.videoId === id)?.title ?? id}
      onReorder={reorderSongs}
      disabled={!canReorder}
    >
      <div className="mt-2 flex flex-col px-4 md:px-6 lg:px-8">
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
