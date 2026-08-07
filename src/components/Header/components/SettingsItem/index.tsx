// libs
import { Settings } from "lucide-react";
// components
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

const SettingsItem = () => (
  <DropdownMenuItem className="cursor-pointer gap-2.5 px-2.5 py-2">
    <Settings /> Settings
  </DropdownMenuItem>
);

export default SettingsItem;
