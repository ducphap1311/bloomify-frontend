"use client";
// libs
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
// types
import type { TSignUpValues } from "@/types/SignUp";
// components
import SignUpTitles from "../../components/SignUpTitles";
import { FieldGroup } from "@/components/ui/field";
import UserNameField from "../../components/UserNameField";
import ConfirmPasswordField from "../../components/ConfirmPasswordField";
import SignUpButton from "../../components/SignUpButton";
import EmailField from "@/components/EmailField";
import PasswordField from "@/components/PasswordField";
import SignInLink from "../../components/SignInLink";
import SocialSignIn from "@/components/SocialSignIn";
// hooks
import useSignUp from "../../hooks/useSignUp";
// forms
import { signUpProps } from "@/forms/SignUp/props";
// others
import CONSTANTS from "@/constants";

const { SIGN_IN, AUTH_SIGN_IN } = CONSTANTS.ROUTES;

const SignUpForm = ({ inModal = false }: { inModal?: boolean }) => {
  const methods = useForm<TSignUpValues>({
    mode: "onTouched",
    resolver: zodResolver(signUpProps.signUpSchema),
    defaultValues: signUpProps.signUpInitialValues
  });
  const { handleSubmit } = methods;
  const { mutateAsync: signUp } = useSignUp();
  const router = useRouter();

  const onSubmit = async (values: TSignUpValues) => {
    try {
      await signUp(values);
      router.replace(inModal ? SIGN_IN : AUTH_SIGN_IN);
    } catch {}
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-card space-y-5 rounded-2xl border p-6 shadow-sm sm:p-8"
      >
        <SignUpTitles />
        <FieldGroup className="gap-2">
          <UserNameField />
          <EmailField />
          <PasswordField />
          <ConfirmPasswordField />
          <SignUpButton />
          <SocialSignIn inModal={inModal} context="signup" />
        </FieldGroup>
        <SignInLink inModal={inModal} />
      </form>
    </FormProvider>
  );
};

export default SignUpForm;
