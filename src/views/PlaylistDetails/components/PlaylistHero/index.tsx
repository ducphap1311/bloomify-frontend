// libs
import { Music } from "lucide-react";
// types
import type { IPlaylistDetails } from "@/types/common";

const PlaylistHero = ({ playlist }: { playlist: IPlaylistDetails }) => (
  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:gap-6">
    <div className="flex size-32 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-fuchsia-500 to-purple-600 shadow-lg sm:size-40 lg:size-48">
      <Music className="size-14 text-white/90 sm:size-16 lg:size-20" />
    </div>
    <div className="flex min-w-0 flex-col gap-2 sm:gap-3">
      <span className="text-sm font-medium">Playlist</span>
      <h1 className="text-2xl font-bold tracking-tight break-words sm:text-3xl lg:text-5xl">
        {playlist.name}
      </h1>
      <span className="text-muted-foreground text-sm">
        {playlist.songCount} {playlist.songCount === 1 ? "song" : "songs"}
      </span>
    </div>
  </div>
);

export default PlaylistHero;
