"use client";
// libs
import { SubmitEvent, useId, useState } from "react";
// components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DialogCancelButton from "@/components/DialogCancelButton";
// hooks
import { useRenamePlaylist } from "@/hooks";

const NAME_MAX_LENGTH = 100;

const RenamePlaylistForm = ({
  playlistId,
  playlistName,
  onClose
}: {
  playlistId: string;
  playlistName: string;
  onClose: () => void;
}) => {
  const inputId = useId();
  const [name, setName] = useState<string>(playlistName);
  const { mutate, isPending } = useRenamePlaylist();

  const trimmed = name.trim();
  const canSave = !!trimmed && trimmed !== playlistName && !isPending;

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSave) return;

    mutate({ playlistId, name: trimmed }, { onSuccess: onClose });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-col gap-2">
        <label htmlFor={inputId} className="text-sm font-medium">
          Playlist name
        </label>
        <Input
          id={inputId}
          value={name}
          onChange={(e) => setName(e.target.value)}
          onFocus={(e) => e.target.select()}
          maxLength={NAME_MAX_LENGTH}
          autoFocus
          className="h-10"
        />
      </div>

      <div className="flex justify-end gap-2 pt-1">
        <DialogCancelButton />
        <Button
          type="submit"
          loading={isPending}
          disabled={!canSave}
          className="cursor-pointer bg-blue-600 text-white hover:bg-blue-600/90"
        >
          Save
        </Button>
      </div>
    </form>
  );
};

export default RenamePlaylistForm;
