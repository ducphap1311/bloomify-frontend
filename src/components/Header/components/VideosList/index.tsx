// components
import { CommandGroup } from "@/components/ui/command";
import VideoItem from "../VideoItem";
// types
import type { IVideo } from "@/types/Header";

const VideoList = ({
  videos,
  handleSelect
}: {
  videos: IVideo[];
  handleSelect: (value: string) => void;
}) => {
  return (
    <CommandGroup>
      {videos.map((video) => (
        <VideoItem {...{ video, handleSelect }} key={video.videoId} />
      ))}
    </CommandGroup>
  );
};

export default VideoList;
