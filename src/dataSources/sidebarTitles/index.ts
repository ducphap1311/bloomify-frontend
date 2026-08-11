// libs
import { Heart, Home, Library, Search } from "lucide-react";

export const MAIN_NAV = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Search, label: "Search", href: "/search" },
  { icon: Library, label: "Your Library", href: "/your-library" }
];

export const ACTIONS = [
  { icon: Heart, label: "Liked Songs", href: "/liked-songs" }
];
