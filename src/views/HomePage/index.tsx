// others
import CONSTANTS from "@/constants";

const { PLAYER_ELEMENT_ID } = CONSTANTS;

const HomePage = () => {
  return (
    <div className="p-8">
      <div className="pointer-events-none fixed top-0 left-[9999px] size-50 opacity-0">
        <div id={PLAYER_ELEMENT_ID} />
      </div>
    </div>
  );
};

export default HomePage;
