// components
import ProfileHeader from "./components/ProfileHeader";
import ProfileBanner from "./mains/ProfileBanner";
import ProfileStats from "./mains/ProfileStats";
import ProfileListening from "./mains/ProfileListening";

const Profile = () => {
  return (
    <div className="flex flex-col gap-6 p-4 md:gap-8 md:p-6 lg:p-8">
      <ProfileHeader />
      <ProfileBanner />
      <ProfileStats />
      <ProfileListening />
    </div>
  );
};

export default Profile;
