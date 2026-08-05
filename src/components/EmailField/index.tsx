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
        placeholder="Enter your email"
        aria-invalid={!!errors.email}
        className="placeholder:text-muted-foreground/60 focus-visible:border-input h-10 focus-visible:ring-0 aria-invalid:ring-0"
        {...register("email")}
      />
      <FieldError errors={[errors.email]} />
    </Field>
  );
};

export default EmailField;
