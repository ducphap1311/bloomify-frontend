"use client";
// libs
import { useState } from "react";
// types
import type { ISong } from "@/types/common";
// components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator
} from "../ui/dropdown-menu";
import CreatePlaylistDialog from "../CreatePlaylistDialog";
import AddToPlaylistTrigger from "./mains/AddToPlaylistTrigger";
import NewPlaylistItem from "./mains/NewPlaylistItem";
import PlaylistOptions from "./mains/PlaylistOptions";
// hooks
import { useAddSongToPlaylist, usePlaylists } from "@/hooks";

const AddToPlaylistMenu = ({ song }: { song: ISong | null }) => {
  const { data: playlists = [] } = usePlaylists();
  const { mutate: addSong } = useAddSongToPlaylist();
  const [createOpen, setCreateOpen] = useState<boolean>(false);

  return (
    <>
      <DropdownMenu>
        <AddToPlaylistTrigger disabled={!song} />
        <DropdownMenuContent
          align="end"
          className="w-52 p-2"
          onClick={(e) => e.stopPropagation()}
        >
          <DropdownMenuGroup>
            <DropdownMenuLabel className="mb-2 tracking-wider uppercase">
              Add to playlist
            </DropdownMenuLabel>
            <PlaylistOptions
              playlists={playlists}
              onSelect={(playlistId) => song && addSong({ playlistId, song })}
            />
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <NewPlaylistItem onSelect={() => setCreateOpen(true)} />
        </DropdownMenuContent>
      </DropdownMenu>
      <span onClick={(e) => e.stopPropagation()}>
        <CreatePlaylistDialog open={createOpen} onOpenChange={setCreateOpen} />
      </span>
    </>
  );
};

export default AddToPlaylistMenu;
