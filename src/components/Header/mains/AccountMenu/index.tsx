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
import { useCurrentUser } from "@/hooks";

const AccountMenu = () => {
  const user = useCurrentUser();

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="hover:bg-muted flex cursor-pointer items-center gap-2 rounded-full p-1">
        <AccountAvatar name={user.displayName} size="sm" />
        <span className="pr-1 text-base font-medium text-gray-800">
          {user.displayName}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <div className="flex items-center gap-3 p-2">
          <AccountAvatar name={user.displayName} size="lg" />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold">
              {user.displayName}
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
