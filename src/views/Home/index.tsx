// components
import HomeGreeting from "./mains/HomeGreeting";
import ContinueListening from "./mains/ContinueListening";
import RecentlyPlayed from "./mains/RecentlyPlayed";

const Home = () => {
  return (
    <div className="flex flex-col gap-8 p-4 md:gap-10 md:p-6 lg:p-8">
      <HomeGreeting />
      <ContinueListening />
      <RecentlyPlayed />
    </div>
  );
};

export default Home;
