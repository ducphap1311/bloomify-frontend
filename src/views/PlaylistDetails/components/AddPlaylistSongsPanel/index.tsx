"use client";
// libs
import { useState } from "react";
// types
import type { ISong } from "@/types/common";
// components
import SongSearchFilterInput from "@/components/SongSearchFilterInput";
import AddSongResults from "../AddSongResults";
// hooks
import { useAddSongToPlaylist, useDebounce } from "@/hooks";
import useSearchPlaylistSongs from "../../hooks/useSearchPlaylistSongs";

const AddPlaylistSongsPanel = ({ playlistId }: { playlistId: string }) => {
  const [query, setQuery] = useState("");
  const [added, setAdded] = useState<string[]>([]);
  const [pending, setPending] = useState<string[]>([]);
  const debounced = useDebounce(query, 400);
  const {
    data: results = [],
    isLoading,
    isPlaceholderData
  } = useSearchPlaylistSongs(playlistId, debounced);
  const { mutate: addSong } = useAddSongToPlaylist();

  const isSearchPending =
    query.trim() !== debounced.trim() || isLoading || isPlaceholderData;

  const visibleResults = results.filter(
    (song) => !song.isInPlaylist || added.includes(song.videoId)
  );
  const allAlreadyInPlaylist = !!results.length && !visibleResults.length;

  const handleAddSong = (song: ISong) => {
    setPending((prev) => [...prev, song.videoId]);

    addSong(
      { playlistId, song },
      {
        onSuccess: () => setAdded((prev) => [...prev, song.videoId]),
        onSettled: () =>
          setPending((prev) => prev.filter((id) => id !== song.videoId))
      }
    );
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
        allAlreadyInPlaylist={allAlreadyInPlaylist}
        isSearchPending={isSearchPending}
        query={debounced.trim()}
        added={added}
        pending={pending}
        onAdd={handleAddSong}
      />
    </>
  );
};

export default AddPlaylistSongsPanel;
