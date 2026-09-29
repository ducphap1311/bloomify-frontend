// libs
import { useFormContext } from "react-hook-form";
// types
import type {
  TChangePasswordValues,
  TSetPasswordValues
} from "@/types/Settings";
// components
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import PasswordInput from "@/components/PasswordInput";

const SettingsPasswordField = ({
  name,
  label,
  autoComplete
}: {
  name: keyof TChangePasswordValues | keyof TSetPasswordValues;
  label: string;
  autoComplete: "current-password" | "new-password";
}) => {
  const {
    register,
    formState: { errors }
  } = useFormContext<TChangePasswordValues>();
  const error = errors[name];

  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <PasswordInput
        id={name}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        className="h-10 focus-visible:ring-0 aria-invalid:ring-0"
        {...register(name)}
        placeholder="••••••••"
      />
      <FieldError errors={[error]} />
    </Field>
  );
};

export default SettingsPasswordField;
