"use client";
// libs
import { ShieldCheck } from "lucide-react";
// components
import SettingsSectionHeader from "../../components/SettingsSectionHeader";
import SettingsRow from "../../components/SettingsRow";
import ChangePasswordDialog from "../../components/ChangePasswordDialog";
import SetPasswordDialog from "../../components/SetPasswordDialog";
// hooks
import { useCurrentUser, useProfile } from "@/hooks";

const AccountSection = () => {
  const user = useCurrentUser();
  const { data: profile } = useProfile();

  if (!user) return null;

  const needsPassword = profile?.hasPassword === false;

  return (
    <section className="bg-card rounded-xl border">
      <SettingsSectionHeader
        icon={ShieldCheck}
        title="Account"
        description="Manage your account and sign-in details"
      />
      <div className="flex flex-col divide-y px-4 md:px-5">
        <SettingsRow label="Email address" description={user.email} />
        <SettingsRow
          label="Password"
          description={
            needsPassword
              ? "Add a password to also sign in with your email"
              : "Change your sign-in password"
          }
        >
          {needsPassword ? <SetPasswordDialog /> : <ChangePasswordDialog />}
        </SettingsRow>
      </div>
    </section>
  );
};

export default AccountSection;
