"use client";
// components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import AccountAvatar from "../../components/AccountAvatar";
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
      <DropdownMenuTrigger className="bg-muted hover:bg-muted-foreground/15 flex cursor-pointer items-center gap-2 rounded-full py-1 pr-3 pl-1 transition">
        <AccountAvatar name={displayName} src={avatarUrl} size="sm" />
        <span className="text-foreground text-sm font-medium">
          {displayName}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <div className="flex items-center gap-3 p-2">
          <AccountAvatar name={displayName} src={avatarUrl} size="lg" />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold">
              {displayName}
            </span>
            <span className="text-muted-foreground truncate text-xs">
              {user.email}
            </span>
          </div>
        </div>
        <DropdownMenuSeparator />
        <ProfileItem />
        <SettingsItem />
        <SignOutItem />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AccountMenu;
