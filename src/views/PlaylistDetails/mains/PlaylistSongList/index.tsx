// libs
import { useMemo } from "react";
// types
import type { IPlaylistDetails, IPlaylistSong } from "@/types/common";
// components
import PlaylistSongRow from "../../components/PlaylistSongRow";
import PlaylistEmpty from "../../components/PlaylistEmpty";
import PlaylistNoResults from "../../components/PlaylistNoResults";
import SortableSongList from "@/components/SortableSongList";
import SortableSongRow from "@/components/SortableSongRow";
// hooks
import { useReorderPlaylistSongs } from "@/hooks";
// others
import { filterSongs } from "@/utils/LikedSongs";

const PlaylistSongList = ({
  playlist,
  query
}: {
  playlist: IPlaylistDetails;
  query: string;
}) => {
  const visibleSongs = useMemo(
    () => filterSongs(playlist.songs, query) as IPlaylistSong[],
    [playlist.songs, query]
  );
  const canReorder = !query.trim();
  const reorderSongs = useReorderPlaylistSongs(playlist._id);

  if (!playlist.songs.length) return <PlaylistEmpty />;
  if (!visibleSongs.length) return <PlaylistNoResults query={query} />;

  return (
    <SortableSongList
      ids={visibleSongs.map((s) => s.videoId)}
      onReorder={reorderSongs}
      disabled={!canReorder}
    >
      <div className="mt-2 flex flex-col px-8">
        {visibleSongs.map((song, index) => (
          <SortableSongRow
            key={song.videoId}
            id={song.videoId}
            disabled={!canReorder}
          >
            <PlaylistSongRow
              key={song._id}
              {...{
                song,
                index,
                songs: visibleSongs,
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
