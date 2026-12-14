"use client";
// libs
import { useRouter } from "next/navigation";
import { useEffect } from "react";
// components
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import GuestWrapper from "@/wrappers/GuestWrapper";
// others
import { resetUnauthorizedGuard } from "@/services/auth";

const AuthModal = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();

  useEffect(() => resetUnauthorizedGuard, []);

  return (
    <GuestWrapper inModal>
      <Dialog open onOpenChange={(open) => !open && router.back()}>
        <DialogContent
          showCloseButton={false}
          finalFocus={false}
          className="w-full border-none bg-transparent p-0 shadow-none ring-0 sm:max-w-md"
        >
          <DialogTitle className="sr-only">Authentication</DialogTitle>
          {children}
        </DialogContent>
      </Dialog>
    </GuestWrapper>
  );
};

export default AuthModal;
