// types
import type { Metadata } from "next";
// components
import Profile from "@/views/Profile";
// others
import createPageMetadata from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Profile",
  description:
    "Your display name, avatar and a summary of what you have been listening to.",
  path: "/profile"
});

const ProfilePage = () => <Profile />;

export default ProfilePage;
