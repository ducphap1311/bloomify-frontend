"use client";
// libs
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
// components
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
// hooks
import { useSignOut } from "@/hooks";
// others
import { broadcastSignOut, removeAccessToken } from "@/lib/auth";
import CONSTANTS from "@/constants";

const { ROUTES } = CONSTANTS;

const SignOutItem = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate: signOut } = useSignOut();

  const handleSignOut = () => {
    signOut(undefined, {
      onSettled: () => {
        removeAccessToken();
        queryClient.clear();
        broadcastSignOut();
        router.replace(ROUTES.AUTH_SIGN_IN);
      }
    });
  };

  return (
    <DropdownMenuItem
      className="cursor-pointer gap-2.5 px-2.5 py-2"
      variant="destructive"
      onClick={handleSignOut}
    >
      <LogOut />
      Sign out
    </DropdownMenuItem>
  );
};

export default SignOutItem;
