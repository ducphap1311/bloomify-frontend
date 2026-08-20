// libs
import { useFormContext } from "react-hook-form";
import { Loader2 } from "lucide-react";
// types
import type { TSignInValues } from "@/types/SignIn";
// components
import { Button } from "@/components/ui/button";

const SignInButton = () => {
  const {
    formState: { isSubmitting }
  } = useFormContext<TSignInValues>();

  return (
    <Button
      type="submit"
      className="mt-1 w-full cursor-pointer bg-blue-600 py-5 text-white transition hover:bg-blue-600/90 active:bg-blue-600 active:not-aria-[haspopup]:translate-y-0"
      disabled={isSubmitting}
    >
      {isSubmitting && <Loader2 className="size-4 animate-spin" />} Sign in
    </Button>
  );
};

export default SignInButton;
