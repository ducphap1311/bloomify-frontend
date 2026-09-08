// types
import type { ISong } from "@/types/common";
// components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import AddToPlaylistTrigger from "../AddToPlaylistTrigger";
import SaveToLikedItem from "../SaveToLikedItem";
import AddToPlaylistGroup from "../AddToPlaylistGroup";
import NewPlaylistItem from "../NewPlaylistItem";

const AddToPlaylistDropdown = ({
  song,
  excludePlaylistId,
  onSelectPlaylist,
  onCreatePlaylist
}: {
  song: ISong | null;
  excludePlaylistId?: string;
  onSelectPlaylist: (playlistId: string) => void;
  onCreatePlaylist: () => void;
}) => {
  return (
    <DropdownMenu>
      <AddToPlaylistTrigger disabled={!song} />
      <DropdownMenuContent
        align="end"
        className="w-52 p-2"
        onClick={(e) => e.stopPropagation()}
      >
        <SaveToLikedItem song={song} />
        <AddToPlaylistGroup
          excludePlaylistId={excludePlaylistId}
          onSelect={onSelectPlaylist}
        />
        <DropdownMenuSeparator />
        <NewPlaylistItem onSelect={onCreatePlaylist} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AddToPlaylistDropdown;
