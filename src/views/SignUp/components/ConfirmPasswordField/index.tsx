// libs
import { useFormContext } from "react-hook-form";
// types
import type { TSignUpValues } from "@/types/SignUp";
// components
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import PasswordInput from "@/components/PasswordInput";
// others
import CONSTANTS from "@/constants";

const { CONFIRM_PASSWORD } = CONSTANTS.FIELD_NAMES.SIGN_UP;

const ConfirmPasswordField = () => {
  const {
    register,
    formState: { errors }
  } = useFormContext<TSignUpValues>();

  return (
    <Field data-invalid={errors.confirmPassword ? true : undefined}>
      <FieldLabel htmlFor="confirmPassword">Confirm password</FieldLabel>
      <PasswordInput
        id="confirmPassword"
        placeholder="Re-enter your password"
        aria-invalid={!!errors.confirmPassword}
        className="placeholder:text-muted-foreground/60 focus-visible:border-input h-10 focus-visible:ring-0 aria-invalid:ring-0"
        {...register(CONFIRM_PASSWORD)}
      />
      <FieldError errors={[errors.confirmPassword]} />
    </Field>
  );
};

export default ConfirmPasswordField;
