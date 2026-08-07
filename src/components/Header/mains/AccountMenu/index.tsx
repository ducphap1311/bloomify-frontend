// components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import ProfileItem from "../../components/ProfileItem";
import SettingsItem from "../../components/SettingsItem";
import SignOutItem from "../../components/SignOutItem";

const AccountMenu = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="hover:bg-muted flex cursor-pointer items-center gap-2 rounded-full p-1">
        <span className="flex size-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
          B
        </span>
        <span className="pr-1 text-base font-medium text-gray-800">
          Bông hay dỗi
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <div className="flex items-center gap-3 p-2">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-base font-bold text-white">
            B
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold">Bông hay dỗi</span>
            <span className="text-muted-foreground truncate text-xs">
              bong@gmail.com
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
