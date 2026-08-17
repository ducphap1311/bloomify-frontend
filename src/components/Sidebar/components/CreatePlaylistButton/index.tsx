"use client";
// components
import CreatePlaylistTrigger from "../CreatePlaylistTrigger";
import CreatePlaylistDialog from "@/components/CreatePlaylistDialog";

const CreatePlaylistButton = () => {
  return (
    <CreatePlaylistDialog>
      <CreatePlaylistTrigger />
    </CreatePlaylistDialog>
  );
};

export default CreatePlaylistButton;
