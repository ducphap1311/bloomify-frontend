// others
import { SITE_NAME, SITE_TAGLINE } from "@/constants/seo";
// components
import HomeGreeting from "./mains/HomeGreeting";
import ContinueListening from "./mains/ContinueListening";
import RecentlyPlayed from "./mains/RecentlyPlayed";
import HomeAbout from "./mains/HomeAbout";
import HideWhenAuthenticated from "@/wrappers/HideWhenAuthenticated";

const Home = () => {
  return (
    <div className="flex flex-col gap-8 p-4 md:gap-10 md:p-6 lg:p-8">
      <h1 className="sr-only">{`${SITE_NAME} — ${SITE_TAGLINE}`}</h1>
      <HomeGreeting />
      <ContinueListening />
      <RecentlyPlayed />
      <HideWhenAuthenticated>
        <HomeAbout />
      </HideWhenAuthenticated>
    </div>
  );
};

export default Home;
