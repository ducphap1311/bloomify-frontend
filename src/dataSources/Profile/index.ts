// libs
import { Heart, ListMusic, Music2 } from "lucide-react";

export const PROFILE_STATS = [
  {
    key: "songsPlayed",
    label: "Songs played",
    icon: Music2,
    iconClass: "bg-blue-500/10 text-blue-600"
  },
  {
    key: "likedSongs",
    label: "Liked songs",
    icon: Heart,
    iconClass: "bg-rose-500/10 text-rose-500"
  },
  {
    key: "playlists",
    label: "Playlists",
    icon: ListMusic,
    iconClass: "bg-violet-500/10 text-violet-600"
  }
] as const;

export type TProfileStatKey = (typeof PROFILE_STATS)[number]["key"];
