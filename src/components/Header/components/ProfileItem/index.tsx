// libs
import Link from "next/link";
import { User } from "lucide-react";
// components
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
// others
import CONSTANTS from "@/constants";

const { PROFILE } = CONSTANTS.ROUTES;

const ProfileItem = () => (
  <DropdownMenuItem
    render={<Link href={PROFILE} />}
    className="cursor-pointer gap-2.5 px-2.5 py-2"
  >
    <User className="text-muted-foreground size-4" />
    Profile
  </DropdownMenuItem>
);

export default ProfileItem;
