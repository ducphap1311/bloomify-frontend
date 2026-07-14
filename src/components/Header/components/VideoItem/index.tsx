// libs
import Image from "next/image";
// components
import { CommandItem } from "@/components/ui/command";
// types
import type { IVideo } from "@/types/Header";

const VideoItem = ({
  video,
  handleSelect
}: {
  video: IVideo;
  handleSelect: (value: string) => void;
}) => {
  return (
    <CommandItem
      key={video.videoId}
      value={video.videoId}
      onSelect={() => handleSelect(video.title)}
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
