"use client";
// libs
import { LogOut } from "lucide-react";
// components
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
// hooks
import { useSignOut } from "@/hooks";

const SignOutItem = () => {
  const { mutate: signOut } = useSignOut();

  return (
    <DropdownMenuItem
      className="cursor-pointer gap-2.5 px-2.5 py-2"
      variant="destructive"
      onClick={() => signOut()}
    >
      <LogOut className="size-4" />
      Sign out
    </DropdownMenuItem>
  );
};

export default SignOutItem;
