// types
import type { SetState } from "@/types/common";
// components
import { CommandList } from "@/components/ui/command";
import VideosList from "../VideosList";
import DotsLoader from "../DotsLoader";
import VideoNotFound from "../VideosNotFound";
// hooks
import useSearchVideos from "@/hooks/useSearchVideos";
import useDebounce from "@/hooks/useDebounce";

const VideoSearchDropdown = ({
  videoSearchInput,
  setIsResultDropdownOpen,
  setVideoSearchInput,
  isResultDropdownOpen
}: {
  videoSearchInput: string;
  setIsResultDropdownOpen: SetState<boolean>;
  setVideoSearchInput: SetState<string>;
  isResultDropdownOpen: boolean;
}) => {
  const debouncedVideoSearchInput = useDebounce(videoSearchInput, 400);
  const { data: videos, isFetching } = useSearchVideos(
    debouncedVideoSearchInput.toLowerCase().trim()
  );

  const isSearching = debouncedVideoSearchInput.trim().length > 0;

  const handleSelect = (value: string) => {
    setIsResultDropdownOpen(false);
    setVideoSearchInput(value);
  };

  return (
    isResultDropdownOpen &&
    isSearching && (
      <CommandList
        className="bg-popover absolute top-full z-50 mt-2 max-h-80 w-full rounded-xl border shadow-lg"
        onMouseDown={(e) => e.preventDefault()}
      >
        {isFetching ? (
          <DotsLoader />
        ) : videos && videos.length > 0 ? (
          <VideosList {...{ videos, handleSelect }} />
        ) : (
          <VideoNotFound />
        )}
      </CommandList>
    )
  );
};

export default VideoSearchDropdown;
