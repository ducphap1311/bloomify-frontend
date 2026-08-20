// libs
import { useFormContext } from "react-hook-form";
// types
import type { TSignInValues } from "@/types/SignIn";
// components
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const EmailField = () => {
  const {
    register,
    formState: { errors }
  } = useFormContext<TSignInValues>();

  return (
    <Field data-invalid={errors.email ? true : undefined}>
      <FieldLabel htmlFor="email">Email</FieldLabel>
      <Input
        id="email"
        type="email"
        placeholder="you@example.com"
        aria-invalid={!!errors.email}
        className="focus-visible:border-input h-10 focus-visible:ring-0 aria-invalid:ring-0"
        {...register("email")}
        autoComplete="email"
      />
      <FieldError errors={[errors.email]} />
    </Field>
  );
};

export default EmailField;
