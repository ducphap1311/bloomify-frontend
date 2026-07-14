// components
import TrackInfo from "./mains/TrackInfo";
import PlaybackControls from "./mains/PlaybackControls";
import PlayerOptions from "./mains/PlayerOptions";

const Player = () => {
  return (
    <footer className="bg-background grid h-20 grid-cols-3 items-center gap-4 border-t px-10">
      <TrackInfo />
      <PlaybackControls />
      <PlayerOptions />
    </footer>
  );
};

export default Player;
