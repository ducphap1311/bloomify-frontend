// components
import GreetingMessage from "../../components/GreetingMessage";
import ExploreMusicButton from "../../components/ExploreMusicButton";

const HomeGreeting = () => {
  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
      <GreetingMessage />
      <ExploreMusicButton />
    </div>
  );
};

export default HomeGreeting;
