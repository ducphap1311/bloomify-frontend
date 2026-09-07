// types
import type { IPlaylistDetails } from "@/types/common";
// components
import PlayQueueButton from "@/components/PlayQueueButton";
import ShuffleQueueButton from "@/components/ShuffleQueueButton";
import PlaylistHero from "../../components/PlaylistHero";
import SongSearchFilterInput from "@/components/SongSearchFilterInput";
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
  <div className="to-background flex flex-col gap-6 bg-linear-to-b from-violet-500/10 px-8 pt-3 pb-6">
    <BackToLibrary />
    <div className="flex items-end justify-between gap-4">
      <PlaylistHero playlist={playlist} />
      <AddSongDialog playlistId={playlist._id} />
    </div>
    <div className="flex items-center gap-4">
      <PlayQueueButton songs={playlist.songs} queueId={playlist._id} />
      <ShuffleQueueButton songs={playlist.songs} queueId={playlist._id} />
      <DeletePlaylistButton
        playlistId={playlist._id}
        playlistName={playlist.name}
      />
      <div className="ml-auto">
        <SongSearchFilterInput
          value={query}
          onChange={setQuery}
          placeholder="Search in playlist"
          className="w-72"
        />
      </div>
    </div>
  </div>
);

export default PlaylistBanner;
