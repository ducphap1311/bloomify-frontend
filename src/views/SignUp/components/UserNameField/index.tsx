// libs
import { useFormContext } from "react-hook-form";
// types
import type { TSignUpValues } from "@/types/SignUp";
// components
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
// others
import CONSTANTS from "@/constants";

const { USERNAME } = CONSTANTS.FIELD_NAMES.SIGN_UP;

const UserNameField = () => {
  const {
    register,
    formState: { errors }
  } = useFormContext<TSignUpValues>();

  return (
    <Field data-invalid={errors.username ? true : undefined}>
      <FieldLabel htmlFor="username">Username</FieldLabel>
      <Input
        id="username"
        placeholder="Enter your username"
        aria-invalid={!!errors.username}
        {...register(USERNAME)}
        className="placeholder:text-muted-foreground/60 focus-visible:border-input h-10 focus-visible:ring-0 aria-invalid:ring-0"
      />
      <FieldError errors={[errors.username]} />
    </Field>
  );
};

export default UserNameField;
