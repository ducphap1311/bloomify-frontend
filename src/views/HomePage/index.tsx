// others
import CONSTANTS from "@/constants";

const { PLAYER_ELEMENT_ID } = CONSTANTS;

const HomePage = () => {
  return (
    <div className="p-8">
      <div id={PLAYER_ELEMENT_ID} />
    </div>
  );
};

export default HomePage;
