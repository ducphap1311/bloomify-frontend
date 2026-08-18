// types
import type { IPlaylist } from "@/types/common";
// dataSources
import { LIBRARY_GRADIENTS } from "@/dataSources/YourLibrary";
// components
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import PlaylistOption from "../../components/PlaylistOption";

const PlaylistOptions = ({
  playlists,
  onSelect
}: {
  playlists: IPlaylist[];
  onSelect: (playlistId: string) => void;
}) => {
  if (!playlists.length)
    return (
      <DropdownMenuItem
        disabled
        className="text-muted-foreground px-2 py-1.5 text-sm"
      >
        No playlists yet
      </DropdownMenuItem>
    );

  return (
    <>
      {playlists.map((p, i) => (
        <PlaylistOption
          key={p._id}
          name={p.name}
          gradient={LIBRARY_GRADIENTS[i % LIBRARY_GRADIENTS.length]}
          onSelect={() => onSelect(p._id)}
        />
      ))}
    </>
  );
};

export default PlaylistOptions;
