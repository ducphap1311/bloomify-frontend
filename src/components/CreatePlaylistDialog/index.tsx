"use client";
// libs
import { ListMusic } from "lucide-react";
import { useState } from "react";
// types
import type { IPlaylist } from "@/types/common";
// components
import BaseDialog from "@/components/BaseDialog";
import DialogIconBadge from "@/components/DialogIconBadge";
import CreatePlaylistForm from "./mains/CreatePlaylistForm";

const CreatePlaylistDialog = ({
  children,
  open,
  onOpenChange,
  onCreated
}: {
  children?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onCreated?: (playlist: IPlaylist) => void;
}) => {
  const [internalOpen, setInternalOpen] = useState<boolean>(false);
  const isControlled = open !== undefined;
  const actualOpen = isControlled ? open : internalOpen;
  const setOpen = isControlled ? onOpenChange! : setInternalOpen;

  return (
    <BaseDialog
      open={actualOpen}
      onOpenChange={setOpen}
      trigger={children}
      icon={
        <DialogIconBadge
          icon={ListMusic}
          className="bg-violet-500/10 text-violet-600"
        />
      }
      title="Create playlist"
      description="Start with an empty collection."
      className="gap-5"
    >
      <CreatePlaylistForm
        onClose={() => setOpen(false)}
        onCreated={onCreated}
      />
    </BaseDialog>
  );
};

export default CreatePlaylistDialog;
