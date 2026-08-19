// types
import type { IPlaylistDetails } from "@/types/common";
// components
import PlaylistSongRow from "../../components/PlaylistSongRow";
import PlaylistEmpty from "../../components/PlaylistEmpty";

const PlaylistSongList = ({ playlist }: { playlist: IPlaylistDetails }) => {
  if (!playlist.songs.length) return <PlaylistEmpty />;

  return (
    <div className="mt-2 flex flex-col px-8">
      {playlist.songs.map((song, index) => (
        <PlaylistSongRow
          key={song._id}
          {...{ song, index, songs: playlist.songs, playlistId: playlist._id }}
        />
      ))}
    </div>
  );
};

export default PlaylistSongList;
