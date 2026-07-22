// components
import { CommandGroup } from "@/components/ui/command";
import SongItem from "../SongItem";
// types
import type { ISong } from "@/types/Header";

const SongList = ({
  songs,
  handleSelect
}: {
  songs: ISong[];
  handleSelect: (value: string) => void;
}) => {
  return (
    <CommandGroup>
      {songs.map((song) => (
        <SongItem {...{ song, handleSelect }} key={song.id} />
      ))}
    </CommandGroup>
  );
};

export default SongList;
