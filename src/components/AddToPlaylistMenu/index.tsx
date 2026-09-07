"use client";
// libs
import { useState } from "react";
import { Heart } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator
} from "../ui/dropdown-menu";
import CreatePlaylistDialog from "../CreatePlaylistDialog";
import AddToPlaylistTrigger from "./mains/AddToPlaylistTrigger";
import NewPlaylistItem from "./mains/NewPlaylistItem";
import PlaylistOptions from "./mains/PlaylistOptions";
// hooks
import { useAddLikedSongs, useAddSongToPlaylist, usePlaylists } from "@/hooks";

const AddToPlaylistMenu = ({
  song,
  excludePlaylistId
}: {
  song: ISong | null;
  excludePlaylistId?: string;
}) => {
  const { data: playlists = [] } = usePlaylists();
  const { mutate: addSong } = useAddSongToPlaylist();
  const { mutate: addLikedSong } = useAddLikedSongs();
  const [createOpen, setCreateOpen] = useState<boolean>(false);

  const visiblePlaylists = playlists.filter(
    (playlist) => playlist._id !== excludePlaylistId
  );

  return (
    <>
      <DropdownMenu>
        <AddToPlaylistTrigger disabled={!song} />
        <DropdownMenuContent
          align="end"
          className="w-52 p-2"
          onClick={(e) => e.stopPropagation()}
        >
          {!song?.isLiked && (
            <>
              <DropdownMenuItem
                onClick={() => song && addLikedSong(song)}
                className="cursor-pointer gap-2 px-2 py-2 font-medium"
              >
                <Heart className="size-4 fill-current text-red-500/80" />
                Save to Liked Songs
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          )}
          <DropdownMenuGroup>
            <DropdownMenuLabel className="mb-2 tracking-wider uppercase">
              Add to playlist
            </DropdownMenuLabel>
            <PlaylistOptions
              playlists={visiblePlaylists}
              onSelect={(playlistId) => song && addSong({ playlistId, song })}
            />
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <NewPlaylistItem onSelect={() => setCreateOpen(true)} />
        </DropdownMenuContent>
      </DropdownMenu>
      <span onClick={(e) => e.stopPropagation()}>
        <CreatePlaylistDialog
          open={createOpen}
          onOpenChange={setCreateOpen}
          onCreated={(playlist) =>
            song && addSong({ playlistId: playlist._id, song })
          }
        />
      </span>
    </>
  );
};

export default AddToPlaylistMenu;
