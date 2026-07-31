// libs
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
// types
import type { TSignUpValues } from "@/types/SignUp";
// components
import SignUpTitles from "../../components/SignUpTitles";
import { FieldGroup } from "@/components/ui/field";
import UserNameField from "../../components/UserNameField";
import EmailField from "@/views/SignIn/components/EmailField";
import PasswordField from "@/views/SignIn/components/PasswordField";
import ConfirmPasswordField from "../../components/ConfirmPasswordField";
import SignUpButton from "../../components/SignUpButton";
import SignInLink from "../../components/SignInLink";
// forms
import { signUpProps } from "@/forms/SignUp/props";

const SignUpForm = () => {
  const methods = useForm<TSignUpValues>({
    mode: "onTouched",
    resolver: zodResolver(signUpProps.signUpSchema),
    defaultValues: signUpProps.signUpInitialValues
  });
  const { handleSubmit } = methods;

  const onSubmit = (values: TSignUpValues) => {
    console.log(values);
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-card space-y-5 rounded-2xl border p-8 shadow-sm"
      >
        <SignUpTitles />
        <FieldGroup>
          <UserNameField />
          <EmailField />
          <PasswordField />
          <ConfirmPasswordField />
          <SignUpButton />
        </FieldGroup>
        <SignInLink />
      </form>
    </FormProvider>
  );
};

export default SignUpForm;
