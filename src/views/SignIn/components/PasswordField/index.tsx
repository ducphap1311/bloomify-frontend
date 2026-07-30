// libs
import { useFormContext } from "react-hook-form";
// types
import type { TSignInValues } from "@/types/SignIn";
// components
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const PasswordField = () => {
  const {
    register,
    formState: { errors }
  } = useFormContext<TSignInValues>();

  return (
    <Field data-invalid={errors.password ? true : undefined}>
      <FieldLabel htmlFor="password">Password</FieldLabel>
      <Input
        id="password"
        type="password"
        aria-invalid={!!errors.password}
        placeholder="Enter your password"
        {...register("password")}
        className="focus-visible:border-input h-10 focus-visible:ring-0 aria-invalid:ring-0"
      />
      <FieldError errors={[errors.password]} />
    </Field>
  );
};

export default PasswordField;
