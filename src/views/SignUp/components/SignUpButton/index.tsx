// libs
import { useFormContext } from "react-hook-form";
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
      className="w-full cursor-pointer bg-blue-600 py-5 text-white hover:bg-blue-600/90"
      disabled={isSubmitting}
    >
      {isSubmitting ? "Sign up ..." : "Sign up"}
    </Button>
  );
};

export default SignUpButton;
