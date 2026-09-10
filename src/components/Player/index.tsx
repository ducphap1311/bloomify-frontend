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
      <footer className="bg-background flex flex-col gap-1.5 border-t px-3 py-2 md:grid md:h-20 md:grid-cols-3 md:items-center md:gap-4 md:px-6 lg:px-10">
        <TrackInfo />
        <PlaybackControls />
        <PlayerOptions />
      </footer>
      <div className="pointer-events-none fixed top-0 left-[9999px] size-50 opacity-0">
        <div id={PLAYER_ELEMENT_ID} />
      </div>
    </>
  );
};

export default Player;
