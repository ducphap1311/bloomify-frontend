"use client";
// components
import AvatarUpload from "../../components/AvatarUpload";
import EditProfileDialog from "../../components/EditProfileDialog";
import ProfileIdentity from "../../components/ProfileIdentity";
// hooks
import { useCurrentUser, useProfile } from "@/hooks";

const ProfileBanner = () => {
  const user = useCurrentUser();
  const { data: profile } = useProfile();

  if (!user) return null;

  return (
    <div className="flex flex-col items-start gap-4 rounded-xl border bg-linear-to-r from-blue-500/15 via-violet-500/10 to-transparent p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:p-6">
      <div className="flex min-w-0 items-center gap-4 sm:gap-6">
        <AvatarUpload />
        <ProfileIdentity
          username={profile?.username ?? user.displayName}
          email={user.email}
        />
      </div>
      <EditProfileDialog />
    </div>
  );
};

export default ProfileBanner;
