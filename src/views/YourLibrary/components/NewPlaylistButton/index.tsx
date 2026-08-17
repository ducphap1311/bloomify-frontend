// libs
import { Plus } from "lucide-react";
// components
import { DialogTrigger } from "@/components/ui/dialog";
import CreatePlaylistDialog from "@/components/CreatePlaylistDialog";

const NewPlaylistButton = () => {
  return (
    <CreatePlaylistDialog>
      <DialogTrigger className="flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600/90">
        <Plus className="size-4" />
        New playlist
      </DialogTrigger>
    </CreatePlaylistDialog>
  );
};

export default NewPlaylistButton;
