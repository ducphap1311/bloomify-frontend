"use client";
// libs
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
// types
import type { TLoginValues } from "@/types/SignIn";
// forms
import { signInFormProps } from "@/forms/SignIn/props";

const SignIn = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<TLoginValues>({
    resolver: zodResolver(signInFormProps.loginSchema),
    defaultValues: signInFormProps.signInInitialValues
  });

  const onSubmit = (values: TLoginValues) => {
    console.log(values);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-card w-full max-w-sm rounded-xl border p-6 shadow-sm"
    >
      <div className="mb-6 space-y-1 text-center">
        <h1 className="text-2xl font-bold">Sign in</h1>
        <p className="text-muted-foreground text-sm">Welcome to Bloomify</p>
      </div>
      <FieldGroup>
        <Field data-invalid={errors.email ? true : undefined}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>
        <Field data-invalid={errors.password ? true : undefined}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            aria-invalid={!!errors.password}
            placeholder="Enter your password"
            {...register("password")}
          />
          <FieldError errors={[errors.password]} />
        </Field>
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          Sign in
        </Button>
      </FieldGroup>
    </form>
  );
};

export default SignIn;
