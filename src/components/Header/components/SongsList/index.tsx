// types
import type { ISong } from "@/types/common";
// components
import { CommandGroup } from "@/components/ui/command";
import SongItem from "../SongItem";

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
        <SongItem {...{ song, handleSelect }} key={song.videoId} />
      ))}
    </CommandGroup>
  );
};

export default SongList;
