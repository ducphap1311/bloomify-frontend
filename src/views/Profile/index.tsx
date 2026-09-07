// components
import ProfileBanner from "./mains/ProfileBanner";
import ProfileStats from "./mains/ProfileStats";
import ProfileListening from "./mains/ProfileListening";

const Profile = () => {
  return (
    <div className="flex flex-col gap-8 p-8">
      <ProfileBanner />
      <ProfileStats />
      <ProfileListening />
    </div>
  );
};

export default Profile;
