// types
import type { Metadata } from "next";
// components
import Profile from "@/views/Profile";

export const metadata: Metadata = {
  title: "Profile",
  description:
    "Your display name, avatar and a summary of what you have been listening to."
};

const ProfilePage = () => <Profile />;

export default ProfilePage;
