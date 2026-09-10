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
      <DropdownMenuTrigger className="hover:bg-muted aria-expanded:bg-muted flex cursor-pointer items-center gap-2 rounded-full py-1 pr-3 pl-1 transition">
        <AccountAvatar name={displayName} src={avatarUrl} size="sm" />
        <span className="text-foreground text-sm font-medium">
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
