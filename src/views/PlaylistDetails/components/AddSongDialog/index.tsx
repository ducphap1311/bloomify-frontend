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
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import AddSongResults from "../AddSongResults";
// hooks
import { useAddSongToPlaylist, useDebounce, useSearchSongs } from "@/hooks";

const AddSongDialog = ({ playlistId }: { playlistId: string }) => {
  const [query, setQuery] = useState("");
  const [added, setAdded] = useState<string[]>([]);
  const debounced = useDebounce(query, 400);
  const { data: results = [], isFetching } = useSearchSongs(debounced.trim());
  const { mutate: addSong } = useAddSongToPlaylist();

  const handleAddSong = (song: ISong) =>
    addSong(
      { playlistId, song },
      { onSuccess: () => setAdded((prev) => [...prev, song.videoId]) }
    );

  return (
    <Dialog>
      <DialogTrigger className="hover:bg-muted flex w-fit cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition">
        <Plus className="size-4" />
        Add songs
      </DialogTrigger>
      <DialogContent className="gap-4 p-6 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-medium">Add songs</DialogTitle>
        </DialogHeader>
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for songs"
          autoFocus
          className="h-10"
        />
        <AddSongResults
          results={results}
          isFetching={isFetching}
          query={debounced.trim()}
          added={added}
          onAdd={handleAddSong}
        />
      </DialogContent>
    </Dialog>
  );
};

export default AddSongDialog;
