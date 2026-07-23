// libs
import Image from "next/image";
// components
import { CommandItem } from "@/components/ui/command";
// types
import type { IVideoSong } from "@/types/Header";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";

const SongItem = ({
  song,
  handleSelect
}: {
  song: IVideoSong;
  handleSelect: (value: string) => void;
}) => {
  const { setCurrentTrack } = usePlayer();

  return (
    <CommandItem
      key={song.videoId}
      value={song.videoId}
      onSelect={() => {
        setCurrentTrack(song);
        handleSelect(song.title);
      }}
      className="flex cursor-pointer items-center gap-3"
    >
      <Image
        src={song.thumbnail}
        alt={song.title}
        width={80}
        height={80}
        className="size-10 shrink-0 rounded-full object-cover"
      />
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-medium">{song.title}</span>
        <span className="text-muted-foreground truncate text-xs">
          {song.author}
        </span>
      </div>
    </CommandItem>
  );
};

export default SongItem;
