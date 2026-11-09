"use client";
// libs
import { useState } from "react";
import { Plus } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// components
import { DialogTrigger } from "@/components/ui/dialog";
import BaseDialog from "@/components/BaseDialog";
import SongSearchFilterInput from "@/components/SongSearchFilterInput";
import AddSongResults from "../AddSongResults";
// hooks
import { useAddSongToPlaylist, useDebounce } from "@/hooks";
import useSearchPlaylistSongs from "../../hooks/useSearchPlaylistSongs";

const AddSongDialog = ({ playlistId }: { playlistId: string }) => {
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
    <BaseDialog
      size="lg"
      centered
      trigger={
        <DialogTrigger className="bg-brand-gradient flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium text-white transition hover:brightness-110 active:scale-95">
          <Plus className="size-4" />
          Add songs
        </DialogTrigger>
      }
      title="Add songs"
      description="Search the catalog and add tracks to this playlist."
    >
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
    </BaseDialog>
  );
};

export default AddSongDialog;
