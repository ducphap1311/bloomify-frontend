// components
import GreetingMessage from "../../components/GreetingMessage";
import ExploreMusicButton from "../../components/ExploreMusicButton";

const HomeGreeting = () => {
  return (
    <div className="flex items-end justify-between gap-4">
      <GreetingMessage />
      <ExploreMusicButton />
    </div>
  );
};

export default HomeGreeting;
