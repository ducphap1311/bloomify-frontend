// libs
import { Clock, Heart, Home, Library } from "lucide-react";

export const MAIN_NAV = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Library, label: "Your Library", href: "/your-library" },
  { icon: Clock, label: "Recently played", href: "/recently-played" }
];

export const ACTIONS = [
  { icon: Heart, label: "Liked Songs", href: "/liked-songs" }
];
