// libs
import { Heart, ListMusic } from "lucide-react";

export const PROFILE_STATS = [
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
