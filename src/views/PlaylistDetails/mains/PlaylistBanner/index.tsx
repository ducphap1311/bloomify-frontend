// types
import type { IPlaylistDetails } from "@/types/common";
// components
import AddSongDialog from "../../components/AddSongDialog";
import PlayQueueButton from "@/components/PlayQueueButton";
import ShuffleQueueButton from "@/components/ShuffleQueueButton";
import PlaylistHero from "../../components/PlaylistHero";

const PlaylistBanner = ({ playlist }: { playlist: IPlaylistDetails }) => (
  <div className="flex flex-col gap-6 px-8 py-6">
    <PlaylistHero playlist={playlist} />
    <div className="flex items-center gap-4">
      <PlayQueueButton songs={playlist.songs} queueId={playlist._id} />
      <ShuffleQueueButton songs={playlist.songs} queueId={playlist._id} />
      <AddSongDialog playlistId={playlist._id} />
    </div>
  </div>
);

export default PlaylistBanner;
