// components
import { TooltipProvider } from "@/components/ui/tooltip";
import VolumeControl from "../../components/VolumeControl";
import ScreenSizeButton from "../../components/ScreenSizeButton";

const PlayerOptions = () => {
  return (
    <TooltipProvider>
      <div className="hidden items-center justify-end gap-4 md:flex">
        <ScreenSizeButton />
        <VolumeControl />
      </div>
    </TooltipProvider>
  );
};

export default PlayerOptions;
