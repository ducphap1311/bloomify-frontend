// components
import HomeGreeting from "./mains/HomeGreeting";
import ContinueListening from "./mains/ContinueListening";
import RecentlyPlayed from "./mains/RecentlyPlayed";

const Home = () => {
  return (
    <div className="flex flex-col gap-10 p-8">
      <HomeGreeting />
      <ContinueListening />
      {/* QuickPicks: chờ backend /recommendations rồi bật lại */}
      <RecentlyPlayed />
    </div>
  );
};

export default Home;
