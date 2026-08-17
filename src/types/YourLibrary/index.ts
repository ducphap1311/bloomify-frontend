export type TLibraryTab = "all" | "playlists" | "liked";
export type TLibrarySortKey = "recent" | "name";

export interface ILibraryItem {
  id: string;
  title: string;
  subtitle: string;
  href?: string;
  gradient: string;
  kind: "liked" | "playlist";
}
