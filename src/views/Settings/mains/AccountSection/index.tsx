"use client";
// libs
import { ShieldCheck } from "lucide-react";
// components
import ChangePasswordDialog from "../../components/ChangePasswordDialog";
// hooks
import { useCurrentUser } from "@/hooks";

const AccountSection = () => {
  const user = useCurrentUser();

  if (!user) return null;

  return (
    <section className="bg-card rounded-xl border">
      <div className="flex items-center gap-4 border-b p-5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-600">
          <ShieldCheck className="size-5" />
        </span>
        <div className="flex flex-col">
          <h2 className="font-semibold">Account</h2>
          <p className="text-muted-foreground text-sm">
            Manage your account and sign-in details
          </p>
        </div>
      </div>

      <div className="flex flex-col divide-y px-5">
        <div className="flex items-center justify-between gap-4 py-4">
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="text-sm font-medium">Email address</span>
            <span className="text-muted-foreground truncate text-sm">
              {user.email}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 py-4">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">Password</span>
            <span className="text-muted-foreground text-sm">
              Change your sign-in password
            </span>
          </div>
          <ChangePasswordDialog />
        </div>
      </div>
    </section>
  );
};

export default AccountSection;
