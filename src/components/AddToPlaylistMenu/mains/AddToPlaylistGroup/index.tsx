// components
import {
  DropdownMenuGroup,
  DropdownMenuLabel
} from "@/components/ui/dropdown-menu";
import PlaylistOptions from "../PlaylistOptions";
// hooks
import { usePlaylists } from "@/hooks";

const AddToPlaylistGroup = ({
  excludePlaylistId,
  onSelect
}: {
  excludePlaylistId?: string;
  onSelect: (playlistId: string) => void;
}) => {
  const { data: playlists = [] } = usePlaylists();

  // bỏ chính playlist đang mở, rồi đưa playlist vừa dùng lên đầu.
  // sort ngay trên kết quả filter (array mới) -> không mutate cache của usePlaylists
  const visiblePlaylists = playlists
    .filter((playlist) => playlist._id !== excludePlaylistId)
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

  return (
    <DropdownMenuGroup>
      <DropdownMenuLabel className="mb-2 tracking-wider uppercase">
        Add to playlist
      </DropdownMenuLabel>
      {/* chỉ vùng list scroll -> "New playlist" phía dưới luôn nhìn thấy */}
      <div className="max-h-64 overflow-y-auto">
        <PlaylistOptions playlists={visiblePlaylists} onSelect={onSelect} />
      </div>
    </DropdownMenuGroup>
  );
};

export default AddToPlaylistGroup;
