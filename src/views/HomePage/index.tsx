// others
import CONSTANTS from "@/constants";

const { PLAYER_ELEMENT_ID } = CONSTANTS;

const HomePage = () => {
  return (
    <div className="p-8">
      <div className="mx-auto aspect-video w-full max-w-xl overflow-hidden rounded-xl bg-black">
        <div id={PLAYER_ELEMENT_ID} />
      </div>
    </div>
  );
};

export default HomePage;
