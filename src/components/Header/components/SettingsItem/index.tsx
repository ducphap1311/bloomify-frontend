// libs
import Link from "next/link";
import { Settings } from "lucide-react";
// components
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
// others
import CONSTANTS from "@/constants";

const { SETTINGS } = CONSTANTS.ROUTES;

const SettingsItem = () => (
  <DropdownMenuItem
    render={<Link href={SETTINGS} />}
    className="cursor-pointer gap-2.5 px-2.5 py-2"
  >
    <Settings className="text-muted-foreground size-4" />
    Settings
  </DropdownMenuItem>
);

export default SettingsItem;
