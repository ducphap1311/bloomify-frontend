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
    <div className="flex items-center justify-between gap-6 rounded-xl border bg-linear-to-r from-blue-500/15 via-violet-500/10 to-transparent p-6">
      <div className="flex min-w-0 items-center gap-6">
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
