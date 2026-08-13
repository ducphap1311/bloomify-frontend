"use client";
// libs
import { useState } from "react";
// components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DialogClose } from "@/components/ui/dialog";

const CreatePlaylistForm = ({ onClose }: { onClose: () => void }) => {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setName("");
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="playlist-name" className="text-sm font-medium">
          Playlist name
        </label>
        <Input
          id="playlist-name"
          placeholder="e.g. Sunday morning"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
          className="h-10"
        />
      </div>

      <div className="flex justify-end gap-2 pt-1">
        <DialogClose
          render={
            <Button
              type="button"
              variant="outline"
              className="cursor-pointer"
            />
          }
        >
          Cancel
        </DialogClose>
        <Button
          type="submit"
          disabled={!name.trim()}
          className="bg-blue-600 text-white hover:bg-blue-600/90"
        >
          Create
        </Button>
      </div>
    </form>
  );
};

export default CreatePlaylistForm;
