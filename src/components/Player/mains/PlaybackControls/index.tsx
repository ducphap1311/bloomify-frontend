// components
import { TooltipProvider } from "@/components/ui/tooltip";
import ProgressBar from "../../components/ProgressBar";
import ShuffleButton from "../../components/ShuffleButton";
import SkipBackButton from "../../components/SkipBackButton";
import PlayBackButton from "../../components/PlayBackButton";
import SkipForwardButton from "../../components/SkipForwardButton";
import RepeatButton from "../../components/RepeatButton";

const PlaybackControls = () => {
  return (
    <div className="flex flex-col items-center gap-1.5 md:gap-2">
      <TooltipProvider>
        <div className="flex items-center gap-4 md:gap-5">
          <ShuffleButton />
          <SkipBackButton />
          <PlayBackButton />
          <SkipForwardButton />
          <RepeatButton />
        </div>
      </TooltipProvider>
      <ProgressBar />
    </div>
  );
};

export default PlaybackControls;
