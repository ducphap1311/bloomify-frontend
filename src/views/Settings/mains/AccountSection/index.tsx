"use client";
// libs
import { ShieldCheck } from "lucide-react";
// components
import SettingsSectionHeader from "../../components/SettingsSectionHeader";
import SettingsRow from "../../components/SettingsRow";
import ChangePasswordDialog from "../../components/ChangePasswordDialog";
// hooks
import { useCurrentUser } from "@/hooks";

const AccountSection = () => {
  const user = useCurrentUser();

  if (!user) return null;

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
          description="Change your sign-in password"
        >
          <ChangePasswordDialog />
        </SettingsRow>
      </div>
    </section>
  );
};

export default AccountSection;
