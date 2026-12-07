// types
import type { IPlaylistDetails } from "@/types/common";
// components
import PlayQueueButton from "@/components/PlayQueueButton";
import ShuffleQueueButton from "@/components/ShuffleQueueButton";
import PlaylistHero from "../../components/PlaylistHero";
import SongSearchFilterInput from "@/components/SongSearchFilterInput";
import RenamePlaylistButton from "../../components/RenamePlaylistButton";
import DeletePlaylistButton from "../../components/DeletePlaylistButton";
import AddSongDialog from "../../components/AddSongDialog";
import BackToLibrary from "@/views/YourLibrary/components/BackToLibrary";

const PlaylistBanner = ({
  playlist,
  query,
  setQuery
}: {
  playlist: IPlaylistDetails;
  query: string;
  setQuery: (v: string) => void;
}) => (
  <div className="to-background flex flex-col gap-5 bg-linear-to-b from-violet-500/10 px-4 pt-3 pb-5 md:gap-6 md:px-6 md:pb-6 lg:px-8">
    <BackToLibrary />
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
      <PlaylistHero playlist={playlist} />
      <AddSongDialog playlistId={playlist._id} />
    </div>
    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
      <PlayQueueButton songs={playlist.songs} queueId={playlist._id} />
      <ShuffleQueueButton songs={playlist.songs} queueId={playlist._id} />
      <RenamePlaylistButton
        playlistId={playlist._id}
        playlistName={playlist.name}
      />
      <DeletePlaylistButton
        playlistId={playlist._id}
        playlistName={playlist.name}
      />
      <div className="w-full sm:ml-auto sm:w-auto">
        <SongSearchFilterInput
          value={query}
          onChange={setQuery}
          placeholder="Search in playlist"
          className="w-full sm:w-72"
        />
      </div>
    </div>
  </div>
);

export default PlaylistBanner;
