// libs
import { User } from "lucide-react";
// components
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

const ProfileOption = () => (
  <DropdownMenuItem className="cursor-pointer gap-2.5 px-2.5 py-2">
    <User /> Profile
  </DropdownMenuItem>
);

export default ProfileOption;
