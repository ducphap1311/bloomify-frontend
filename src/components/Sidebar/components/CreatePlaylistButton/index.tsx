"use client";
// libs
import { useState } from "react";
// components
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import CreatePlaylistTrigger from "../CreatePlaylistTrigger";
import CreatePlaylistForm from "../CreatePlaylistForm";

const CreatePlaylistButton = () => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <CreatePlaylistTrigger />
      <DialogContent className="gap-5 p-6 sm:max-w-md">
        <DialogHeader className="gap-1.5">
          <DialogTitle className="text-xl font-medium">
            Create playlist
          </DialogTitle>
          <DialogDescription>Start with an empty collection.</DialogDescription>
        </DialogHeader>
        <CreatePlaylistForm onClose={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default CreatePlaylistButton;
