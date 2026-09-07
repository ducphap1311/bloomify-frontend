"use client";
// libs
import { useState } from "react";
import { Plus } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// components
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import SongSearchFilterInput from "@/components/SongSearchFilterInput";
import AddSongResults from "@/views/PlaylistDetails/components/AddSongResults";
// hooks
import { useAddLikedSongs, useDebounce, useSearchSongs } from "@/hooks";

const AddSongDialog = () => {
  const [query, setQuery] = useState("");
  const [added, setAdded] = useState<string[]>([]);
  const debounced = useDebounce(query, 400);
  const { data: results = [], isFetching } = useSearchSongs(debounced.trim());
  const { mutate: addLikedSong } = useAddLikedSongs();

  const visibleResults = results.filter((song) => !song.isLiked);

  const handleAdd = (song: ISong) =>
    addLikedSong(song, {
      onSuccess: () => setAdded((prev) => [...prev, song.videoId])
    });

  return (
    <Dialog>
      <DialogTrigger className="bg-brand-gradient flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium text-white transition hover:brightness-110 active:scale-95">
        <Plus className="size-4" />
        Add songs
      </DialogTrigger>
      <DialogContent className="gap-4 p-6 sm:max-w-lg">
        <DialogHeader className="items-center gap-1.5 text-center">
          <DialogTitle className="text-xl font-medium">
            Add to Liked Songs
          </DialogTitle>
          <DialogDescription>
            Search the catalog and save tracks you love.
          </DialogDescription>
        </DialogHeader>
        <SongSearchFilterInput
          value={query}
          onChange={setQuery}
          placeholder="Search for songs or artists"
          autoFocus
          className="w-full"
        />
        <AddSongResults
          results={visibleResults}
          isFetching={isFetching || query.trim() !== debounced.trim()}
          query={debounced.trim()}
          added={added}
          onAdd={handleAdd}
        />
      </DialogContent>
    </Dialog>
  );
};

export default AddSongDialog;
