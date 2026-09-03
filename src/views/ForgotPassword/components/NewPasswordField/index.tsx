// libs
import { useFormContext } from "react-hook-form";
// types
import type { TResetPasswordValues } from "@/types/ForgotPassword";
// components
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import PasswordInput from "@/components/PasswordInput";

const NewPasswordField = ({
  name,
  label
}: {
  name: keyof TResetPasswordValues;
  label: string;
}) => {
  const {
    register,
    formState: { errors }
  } = useFormContext<TResetPasswordValues>();
  const error = errors[name];

  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <PasswordInput
        id={name}
        autoComplete="new-password"
        aria-invalid={!!error}
        className="h-10"
        {...register(name)}
        placeholder="••••••••"
      />
      <FieldError errors={[error]} />
    </Field>
  );
};

export default NewPasswordField;
