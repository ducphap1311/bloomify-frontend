// libs
import Image from "next/image";
// components
import { CommandItem } from "@/components/ui/command";
// types
import type { IVideo } from "@/types/Header";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";

const VideoItem = ({
  video,
  handleSelect
}: {
  video: IVideo;
  handleSelect: (value: string) => void;
}) => {
  const { setCurrentTrack } = usePlayer();

  return (
    <CommandItem
      key={video.id}
      value={video.id}
      onSelect={() => {
        setCurrentTrack(video);
        handleSelect(video.title);
      }}
      className="flex cursor-pointer items-center gap-3"
    >
      <Image
        src={video.thumbnail}
        alt={video.title}
        width={80}
        height={80}
        className="size-10 shrink-0 rounded-full object-cover"
      />
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-medium">{video.title}</span>
        <span className="text-muted-foreground truncate text-xs">
          {video.author}
        </span>
      </div>
    </CommandItem>
  );
};

export default VideoItem;
