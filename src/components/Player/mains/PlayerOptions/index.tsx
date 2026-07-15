// components
import VolumeControl from "../../components/VolumeControl";
import ScreenSizeButton from "../../components/ScreenSizeButton";

const PlayerOptions = () => {
  return (
    <div className="flex items-center justify-end gap-4">
      <ScreenSizeButton />
      <VolumeControl />
    </div>
  );
};

export default PlayerOptions;
