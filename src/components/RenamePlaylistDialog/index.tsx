"use client";
// libs
import { Pencil } from "lucide-react";
// components
import BaseDialog from "@/components/BaseDialog";
import DialogIconBadge from "@/components/DialogIconBadge";
import RenamePlaylistForm from "./mains/RenamePlaylistForm";

const RenamePlaylistDialog = ({
  open,
  onOpenChange,
  trigger,
  playlistId,
  playlistName
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: React.ReactNode;
  playlistId: string;
  playlistName: string;
}) => (
  <BaseDialog
    open={open}
    onOpenChange={onOpenChange}
    trigger={trigger}
    icon={
      <DialogIconBadge
        icon={Pencil}
        className="bg-violet-500/10 text-violet-600"
      />
    }
    title="Rename playlist"
    description="The songs and their order stay the same."
    className="gap-5"
  >
    <RenamePlaylistForm
      playlistId={playlistId}
      playlistName={playlistName}
      onClose={() => onOpenChange(false)}
    />
  </BaseDialog>
);

export default RenamePlaylistDialog;
