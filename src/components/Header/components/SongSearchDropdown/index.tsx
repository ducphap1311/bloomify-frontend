// types
import type { SetState } from "@/types/common";
// components
import { CommandList } from "@/components/ui/command";
import SongsList from "../SongsList";
import DotsLoader from "../DotsLoader";
import SongNotFound from "../SongsNotFound";
// hooks
import { useSearchSongs } from "@/hooks";

const SongSearchDropdown = ({
  debouncedSongSearchInput,
  isListOpen,
  setIsResultDropdownOpen,
  setSongSearchInput
}: {
  debouncedSongSearchInput: string;
  isListOpen: boolean;
  setIsResultDropdownOpen: SetState<boolean>;
  setSongSearchInput: SetState<string>;
}) => {
  const { data: songs, isFetching } = useSearchSongs(
    isListOpen ? debouncedSongSearchInput.toLowerCase().trim() : ""
  );

  const handleSelect = (value: string) => {
    setIsResultDropdownOpen(false);
    setSongSearchInput(value);
  };

  return (
    isListOpen && (
      <CommandList
        className="bg-popover fixed inset-x-2 top-[72px] z-50 mt-2 max-h-80 rounded-xl border shadow-lg md:absolute md:inset-x-auto md:top-full md:w-full"
        onMouseDown={(e) => e.preventDefault()}
      >
        {isFetching ? (
          <DotsLoader />
        ) : songs && songs.length > 0 ? (
          <SongsList {...{ songs, handleSelect }} />
        ) : (
          <SongNotFound />
        )}
      </CommandList>
    )
  );
};

export default SongSearchDropdown;
