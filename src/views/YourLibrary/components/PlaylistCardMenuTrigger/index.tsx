// libs
import { MoreHorizontal } from "lucide-react";
// components
import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const PlaylistCardMenuTrigger = ({
  playlistName
}: {
  playlistName: string;
}) => (
  <DropdownMenuTrigger
    aria-label={`More options for ${playlistName}`}
    className="absolute top-2 right-2 flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white transition hover:bg-black/60 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 md:data-popup-open:opacity-100"
  >
    <MoreHorizontal className="size-4" />
  </DropdownMenuTrigger>
);

export default PlaylistCardMenuTrigger;
