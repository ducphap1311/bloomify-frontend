// types
import type { ISong } from "@/types/common";
import type { SortDir, SortKey } from "@/types/LikedSongs";

const durationToSeconds = (d: string) =>
  d.split(":").reduce((acc, part) => acc * 60 + Number(part), 0);

export const filterSongs = (songs: ISong[], query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return songs;

  return songs.filter(
    (s) =>
      s.title.toLowerCase().includes(q) || s.author.toLowerCase().includes(q)
  );
};

export const sortSongs = (songs: ISong[] = [], key: SortKey, dir: SortDir) => {
  const factor = dir === "asc" ? 1 : -1;

  return [...songs].sort((a, b) => {
    switch (key) {
      case "title":
        return a.title.localeCompare(b.title) * factor;
      case "author":
        return a.author.localeCompare(b.author) * factor;
      case "duration":
        return (
          (durationToSeconds(a.duration) - durationToSeconds(b.duration)) *
          factor
        );
      case "dateAdded":
      default:
        return (
          (new Date(a.likedAt ?? 0).getTime() -
            new Date(b.likedAt ?? 0).getTime()) *
          factor
        );
    }
  });
};
