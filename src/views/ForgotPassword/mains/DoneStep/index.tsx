// libs
import Link from "next/link";
import { CircleCheck } from "lucide-react";
// components
import { Button } from "@/components/ui/button";
// others
import CONSTANTS from "@/constants";

const DoneStep = () => (
  <div className="bg-card flex flex-col items-center gap-4 rounded-2xl border p-6 text-center shadow-sm sm:p-8">
    <CircleCheck className="size-12 text-green-500" />
    <div className="space-y-1">
      <h1 className="text-2xl font-bold">Password updated</h1>
      <p className="text-muted-foreground text-sm">
        You&apos;ve been signed out everywhere. Sign in with your new password.
      </p>
    </div>
    <Button
      nativeButton={false}
      render={<Link href={CONSTANTS.ROUTES.AUTH_SIGN_IN} />}
      className="w-full bg-blue-600 py-5 text-white hover:bg-blue-600/90"
    >
      Back to sign in
    </Button>
  </div>
);

export default DoneStep;
