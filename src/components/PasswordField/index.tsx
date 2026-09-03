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

const PasswordField = ({ labelAction }: { labelAction?: React.ReactNode }) => {
  const {
    register,
    formState: { errors }
  } = useFormContext<TSignInValues>();

  return (
    <Field data-invalid={errors.password ? true : undefined}>
      <div className="flex items-center justify-between">
        <FieldLabel htmlFor="password">Password</FieldLabel>
        {labelAction}
      </div>
      <PasswordInput
        id="password"
        aria-invalid={!!errors.password}
        className="focus-visible:border-input h-10 focus-visible:ring-0 aria-invalid:ring-0"
        {...register(PASSWORD)}
        placeholder="••••••••"
      />
      <FieldError errors={[errors.password]} />
    </Field>
  );
};

export default PasswordField;
