"use client";
// components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import AccountAvatar from "../../components/AccountAvatar";
import AccountMenuHeader from "../../components/AccountMenuHeader";
import ProfileItem from "../../components/ProfileItem";
import SettingsItem from "../../components/SettingsItem";
import SignOutItem from "../../components/SignOutItem";
// hooks
import { useCurrentUser, useProfile } from "@/hooks";

const AccountMenu = () => {
  const user = useCurrentUser();
  const { data: profile } = useProfile();

  if (!user) return null;

  const displayName = profile?.username ?? user.displayName;
  const avatarUrl = profile?.avatarUrl;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu, ${displayName}`}
        className="hover:bg-muted aria-expanded:bg-muted flex cursor-pointer items-center gap-2 rounded-full p-1 transition sm:py-1 sm:pr-3 sm:pl-1"
      >
        <AccountAvatar name={displayName} src={avatarUrl} size="sm" />
        <span className="text-foreground hidden text-sm font-medium sm:inline">
          {displayName}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <AccountMenuHeader
          displayName={displayName}
          email={user.email}
          avatarUrl={avatarUrl}
        />
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <ProfileItem />
          <SettingsItem />
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <SignOutItem />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AccountMenu;
