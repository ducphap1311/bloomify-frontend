// libs
import Link from "next/link";
import { LogIn } from "lucide-react";
// components
import { Button } from "@/components/ui/button";
// others
import CONSTANTS from "@/constants";
import { cn } from "@/lib/utils";

const { SIGN_IN } = CONSTANTS.ROUTES;

const SignInPrompt = ({
  title,
  description,
  compact = false
}: {
  title: string;
  description: string;
  compact?: boolean;
}) => (
  <div
    className={cn(
      "flex flex-col items-center px-4 text-center",
      compact ? "gap-3 py-8" : "gap-5 py-12"
    )}
  >
    <span
      aria-hidden
      className={cn(
        "bg-muted text-muted-foreground flex items-center justify-center rounded-full",
        compact ? "size-11" : "size-14"
      )}
    >
      <LogIn className={compact ? "size-5" : "size-7"} />
    </span>
    <div className="flex max-w-md flex-col gap-1">
      <p className="font-medium">{title}</p>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
    <Button
      nativeButton={false}
      render={<Link href={SIGN_IN} />}
      size={compact ? "sm" : "default"}
      className="cursor-pointer bg-blue-600 px-4 text-white hover:bg-blue-600/90"
    >
      Sign in
    </Button>
  </div>
);

export default SignInPrompt;
