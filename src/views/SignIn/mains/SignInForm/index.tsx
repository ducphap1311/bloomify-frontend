"use client";
// libs
import { FieldGroup } from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
// types
import type { TSignInValues } from "@/types/SignIn";
// components
import SignInButton from "../../components/SignInButton";
import EmailField from "@/components/EmailField";
import PasswordField from "@/components/PasswordField";
import SignUpLink from "../../components/SignUpLink";
import SignInTitles from "../../components/SignInTitles";
// hooks
import { useSignIn } from "@/hooks";
// forms
import { signInFormProps } from "@/forms/SignIn/props";
// others
import CONSTANTS from "@/constants";
import { setAccessToken } from "@/lib/auth";

const { HOME } = CONSTANTS.ROUTES;

const SignInForm = () => {
  const methods = useForm<TSignInValues>({
    mode: "onTouched",
    resolver: zodResolver(signInFormProps.loginSchema),
    defaultValues: signInFormProps.signInInitialValues
  });
  const { handleSubmit } = methods;
  const { mutateAsync: signIn } = useSignIn();
  const router = useRouter();

  const onSubmit = async (values: TSignInValues) => {
    try {
      const { accessToken } = await signIn(values);
      setAccessToken(accessToken);
      router.replace(HOME);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-card space-y-5 rounded-2xl border p-8 shadow-sm"
      >
        <SignInTitles />
        <FieldGroup className="gap-3">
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
