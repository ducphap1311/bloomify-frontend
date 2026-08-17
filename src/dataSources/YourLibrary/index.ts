// types
import type { TLibrarySortKey, TLibraryTab } from "@/types/YourLibrary";

export const LIBRARY_GRADIENTS = [
  "from-rose-500 to-orange-500",
  "from-sky-500 to-blue-600",
  "from-emerald-500 to-teal-600",
  "from-fuchsia-500 to-purple-600",
  "from-amber-500 to-red-500"
];

export const LIBRARY_TABS: { key: TLibraryTab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "playlists", label: "Playlists" },
  { key: "liked", label: "Liked" }
];

export const LIBRARY_SORT_OPTIONS: { key: TLibrarySortKey; label: string }[] = [
  { key: "recent", label: "Recently added" },
  { key: "name", label: "Name (A–Z)" }
];
