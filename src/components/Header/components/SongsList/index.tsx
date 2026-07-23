// types
import type { IVideoSong } from "@/types/Header";
// components
import { CommandGroup } from "@/components/ui/command";
import SongItem from "../SongItem";

const SongList = ({
  songs,
  handleSelect
}: {
  songs: IVideoSong[];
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
