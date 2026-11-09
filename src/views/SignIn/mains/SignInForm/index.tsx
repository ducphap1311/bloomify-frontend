"use client";
// libs
import { FieldGroup } from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
// types
import type { TSignInValues } from "@/types/SignIn";
// components
import SignInButton from "../../components/SignInButton";
import EmailField from "@/components/EmailField";
import PasswordField from "@/components/PasswordField";
import SignInTitles from "../../components/SignInTitles";
import SignUpLink from "../../components/SignUpLink";
import ForgotPasswordLink from "../../components/ForgotPasswordLink";
import SocialSignIn from "@/components/SocialSignIn";
// hooks
import { useSignInRedirect } from "@/hooks";
import useSignIn from "../../hooks/useSignIn";
// forms
import { signInFormProps } from "@/forms/SignIn/props";

const SignInForm = ({ inModal = false }: { inModal?: boolean }) => {
  const methods = useForm<TSignInValues>({
    mode: "onTouched",
    resolver: zodResolver(signInFormProps.loginSchema),
    defaultValues: signInFormProps.signInInitialValues
  });
  const { handleSubmit } = methods;
  const { mutateAsync: signIn } = useSignIn();
  const redirectAfterSignIn = useSignInRedirect(inModal);

  const onSubmit = async (values: TSignInValues) => {
    try {
      await signIn(values);
      redirectAfterSignIn();
    } catch {}
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-card space-y-5 rounded-2xl border p-6 shadow-sm sm:p-8"
      >
        <SignInTitles />
        <FieldGroup className="gap-3">
          <EmailField />
          <PasswordField labelAction={<ForgotPasswordLink />} />
          <SignInButton />
          <SocialSignIn inModal={inModal} context="signin" promptOneTap />
        </FieldGroup>
        <SignUpLink inModal={inModal} />
      </form>
    </FormProvider>
  );
};

export default SignInForm;
