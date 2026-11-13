"use client";
// libs
import { useState } from "react";
// types
import type { ISong } from "@/types/common";
// components
import SongSearchFilterInput from "@/components/SongSearchFilterInput";
import AddSongResults from "@/views/PlaylistDetails/components/AddSongResults";
// hooks
import { useAddLikedSongs, useDebounce, useSearchSongs } from "@/hooks";

const AddLikedSongsPanel = () => {
  const [query, setQuery] = useState("");
  const [added, setAdded] = useState<string[]>([]);
  const [pending, setPending] = useState<string[]>([]);
  const debounced = useDebounce(query, 400);
  const { data: results = [], isLoading } = useSearchSongs(debounced.trim());
  const { mutate: addLikedSong } = useAddLikedSongs();

  const visibleResults = results.filter((song) => !song.isLiked);

  const isSearchPending = query.trim() !== debounced.trim() || isLoading;

  const handleAdd = (song: ISong) => {
    setPending((prev) => [...prev, song.videoId]);

    addLikedSong(song, {
      onSuccess: () => setAdded((prev) => [...prev, song.videoId]),
      onSettled: () =>
        setPending((prev) => prev.filter((id) => id !== song.videoId))
    });
  };

  return (
    <>
      <SongSearchFilterInput
        value={query}
        onChange={setQuery}
        placeholder="Search for songs or artists"
        autoFocus
        className="w-full"
      />
      <AddSongResults
        results={visibleResults}
        isSearchPending={isSearchPending}
        query={debounced.trim()}
        added={added}
        pending={pending}
        onAdd={handleAdd}
      />
    </>
  );
};

export default AddLikedSongsPanel;
