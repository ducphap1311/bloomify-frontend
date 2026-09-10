// components
import VolumeControl from "../../components/VolumeControl";
import ScreenSizeButton from "../../components/ScreenSizeButton";

const PlayerOptions = () => {
  return (
    <div className="hidden items-center justify-end gap-4 md:flex">
      <ScreenSizeButton />
      <VolumeControl />
    </div>
  );
};

export default PlayerOptions;
