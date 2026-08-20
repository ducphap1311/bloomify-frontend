// libs
import { useMemo } from "react";
// types
import type { IPlaylistDetails, IPlaylistSong } from "@/types/common";
// components
import PlaylistSongRow from "../../components/PlaylistSongRow";
import PlaylistEmpty from "../../components/PlaylistEmpty";
import PlaylistNoResults from "../../components/PlaylistNoResults";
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

  if (!playlist.songs.length) return <PlaylistEmpty />;
  if (!visibleSongs.length) return <PlaylistNoResults query={query} />;

  return (
    <div className="mt-2 flex flex-col px-8">
      {visibleSongs.map((song, index) => (
        <PlaylistSongRow
          key={song._id}
          {...{ song, index, songs: playlist.songs, playlistId: playlist._id }}
        />
      ))}
    </div>
  );
};

export default PlaylistSongList;
