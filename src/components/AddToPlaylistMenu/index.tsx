"use client";
// libs
import { useState } from "react";
// types
import type { ISong } from "@/types/common";
// components
import CreatePlaylistDialog from "../CreatePlaylistDialog";
import AddToPlaylistDropdown from "./mains/AddToPlaylistDropdown";
// hooks
import { useAddSongToPlaylist } from "@/hooks";

const AddToPlaylistMenu = ({
  song,
  excludePlaylistId
}: {
  song: ISong | null;
  excludePlaylistId?: string;
}) => {
  const { mutate: addSong } = useAddSongToPlaylist();
  const [createOpen, setCreateOpen] = useState<boolean>(false);

  const handleAddToPlaylist = (playlistId: string) => {
    if (!song) return;

    addSong({ playlistId, song });
  };

  return (
    <>
      <AddToPlaylistDropdown
        song={song}
        excludePlaylistId={excludePlaylistId}
        onSelectPlaylist={handleAddToPlaylist}
        onCreatePlaylist={() => setCreateOpen(true)}
      />
      <span onClick={(e) => e.stopPropagation()}>
        <CreatePlaylistDialog
          open={createOpen}
          onOpenChange={setCreateOpen}
          onCreated={(playlist) => handleAddToPlaylist(playlist._id)}
        />
      </span>
    </>
  );
};

export default AddToPlaylistMenu;
