// libs
import { useFormContext } from "react-hook-form";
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
      className="w-full cursor-pointer bg-blue-600 py-4 text-white hover:bg-blue-600/90"
      disabled={isSubmitting}
    >
      {isSubmitting ? "Sign in ..." : "Sign in"}
    </Button>
  );
};

export default SignInButton;
