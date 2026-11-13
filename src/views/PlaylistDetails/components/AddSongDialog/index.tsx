// libs
import { Plus } from "lucide-react";
// components
import { DialogTrigger } from "@/components/ui/dialog";
import BaseDialog from "@/components/BaseDialog";
import AddPlaylistSongsPanel from "../AddPlaylistSongsPanel";

const AddSongDialog = ({ playlistId }: { playlistId: string }) => (
  <BaseDialog
    size="lg"
    centered
    trigger={
      <DialogTrigger className="bg-brand-gradient flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium text-white transition hover:brightness-110 active:scale-95">
        <Plus className="size-4" />
        Add songs
      </DialogTrigger>
    }
    title="Add songs"
    description="Search the catalog and add tracks to this playlist."
  >
    <AddPlaylistSongsPanel playlistId={playlistId} />
  </BaseDialog>
);

export default AddSongDialog;
