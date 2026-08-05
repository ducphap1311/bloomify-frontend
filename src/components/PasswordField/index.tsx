// libs
import { useFormContext } from "react-hook-form";
// types
import type { TSignInValues } from "@/types/SignIn";
// components
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import PasswordInput from "@/components/PasswordInput";
// others
import CONSTANTS from "@/constants";

const { PASSWORD } = CONSTANTS.FIELD_NAMES.SIGN_IN;

const PasswordField = () => {
  const {
    register,
    formState: { errors }
  } = useFormContext<TSignInValues>();

  return (
    <Field data-invalid={errors.password ? true : undefined}>
      <FieldLabel htmlFor="password">Password</FieldLabel>
      <PasswordInput
        id="password"
        placeholder="Enter your password"
        aria-invalid={!!errors.password}
        className="placeholder:text-muted-foreground/60 focus-visible:border-input h-10 focus-visible:ring-0 aria-invalid:ring-0"
        {...register(PASSWORD)}
      />
      <FieldError errors={[errors.password]} />
    </Field>
  );
};

export default PasswordField;
