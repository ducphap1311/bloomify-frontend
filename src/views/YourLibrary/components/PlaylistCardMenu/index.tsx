"use client";
// libs
import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
// components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem
} from "@/components/ui/dropdown-menu";
import RenamePlaylistDialog from "@/components/RenamePlaylistDialog";
import DeletePlaylistDialog from "@/components/DeletePlaylistDialog";
import PlaylistCardMenuTrigger from "../PlaylistCardMenuTrigger";

type TPlaylistDialog = "rename" | "delete" | null;

const PlaylistCardMenu = ({
  playlistId,
  playlistName
}: {
  playlistId: string;
  playlistName: string;
}) => {
  const [dialog, setDialog] = useState<TPlaylistDialog>(null);

  const handleOpenChange = (open: boolean) => {
    if (!open) setDialog(null);
  };

  return (
    <>
      <DropdownMenu>
        <PlaylistCardMenuTrigger playlistName={playlistName} />
        <DropdownMenuContent align="end" className="w-40 p-1.5">
          <DropdownMenuItem
            onClick={() => setDialog("rename")}
            className="cursor-pointer gap-2 py-2"
          >
            <Pencil />
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={() => setDialog("delete")}
            className="cursor-pointer gap-2 py-2"
          >
            <Trash2 />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <RenamePlaylistDialog
        open={dialog === "rename"}
        onOpenChange={handleOpenChange}
        playlistId={playlistId}
        playlistName={playlistName}
      />
      <DeletePlaylistDialog
        open={dialog === "delete"}
        onOpenChange={handleOpenChange}
        playlistId={playlistId}
        playlistName={playlistName}
      />
    </>
  );
};

export default PlaylistCardMenu;
