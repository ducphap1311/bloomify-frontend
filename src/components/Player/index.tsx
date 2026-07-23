// components
import TrackInfo from "./mains/TrackInfo";
import PlaybackControls from "./mains/PlaybackControls";
import PlayerOptions from "./mains/PlayerOptions";
// others
import CONSTANTS from "@/constants";

const { PLAYER_ELEMENT_ID } = CONSTANTS;

const Player = () => {
  return (
    <>
      <footer className="bg-background grid h-20 grid-cols-3 items-center gap-4 border-t px-10">
        <TrackInfo />
        <PlaybackControls />
        <PlayerOptions />
      </footer>
      <div className="left[9999px] pointer-events-none fixed top-0 size-50 opacity-0">
        <div id={PLAYER_ELEMENT_ID} />
      </div>
    </>
  );
};

export default Player;
