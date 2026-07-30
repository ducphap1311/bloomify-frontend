"use client";
// libs
import { FieldGroup } from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
// types
import type { TSignInValues } from "@/types/SignIn";
// components
import EmailField from "../../components/EmailField";
import PasswordField from "../../components/PasswordField";
import SignInButton from "../../components/SignInButton";
import SignUpLink from "../../components/SignUpLink";
import SignInTitles from "../../components/SignInTitles";
// forms
import { signInFormProps } from "@/forms/SignIn/props";

const SignInForm = () => {
  const methods = useForm<TSignInValues>({
    mode: "onTouched",
    resolver: zodResolver(signInFormProps.loginSchema),
    defaultValues: signInFormProps.signInInitialValues
  });
  const { handleSubmit } = methods;

  const onSubmit = (values: TSignInValues) => {
    console.log(values);
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-card space-y-5 rounded-2xl border p-8 shadow-sm"
      >
        <SignInTitles />
        <FieldGroup>
          <EmailField />
          <PasswordField />
          <SignInButton />
        </FieldGroup>
        <SignUpLink />
      </form>
    </FormProvider>
  );
};

export default SignInForm;
