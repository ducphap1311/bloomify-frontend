// libs
import { useFormContext } from "react-hook-form";
import { Loader2 } from "lucide-react";
// types
import type { TSignUpValues } from "@/types/SignUp";
// components
import { Button } from "@/components/ui/button";

const SignUpButton = () => {
  const {
    formState: { isSubmitting }
  } = useFormContext<TSignUpValues>();

  return (
    <Button
      type="submit"
      className="w-full cursor-pointer bg-blue-600 py-5 text-white transition hover:bg-blue-600/90 active:not-aria-[haspopup]:translate-y-0"
      disabled={isSubmitting}
    >
      {isSubmitting && <Loader2 className="size-4 animate-spin" />} Sign up
    </Button>
  );
};

export default SignUpButton;
