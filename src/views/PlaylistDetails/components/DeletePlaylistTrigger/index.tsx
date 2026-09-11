// libs
import { Trash2 } from "lucide-react";
// components
import { DialogTrigger } from "@/components/ui/dialog";

const DeletePlaylistTrigger = () => (
  <DialogTrigger
    aria-label="Delete playlist"
    className="text-muted-foreground cursor-pointer transition hover:text-red-500"
  >
    <Trash2 className="size-5" />
  </DialogTrigger>
);

export default DeletePlaylistTrigger;
