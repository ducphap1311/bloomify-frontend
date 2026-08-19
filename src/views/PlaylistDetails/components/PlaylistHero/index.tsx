// libs
import { Music } from "lucide-react";
// types
import type { IPlaylistDetails } from "@/types/common";

const PlaylistHero = ({ playlist }: { playlist: IPlaylistDetails }) => (
  <div className="flex items-end gap-6">
    <div className="flex size-48 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-fuchsia-500 to-purple-600 shadow-lg">
      <Music className="size-20 text-white/90" />
    </div>
    <div className="flex flex-col gap-3">
      <span className="text-sm font-medium">Playlist</span>
      <h1 className="text-5xl font-bold tracking-tight">{playlist.name}</h1>
      <span className="text-muted-foreground text-sm">
        {playlist.songCount} {playlist.songCount === 1 ? "song" : "songs"}
      </span>
    </div>
  </div>
);

export default PlaylistHero;
