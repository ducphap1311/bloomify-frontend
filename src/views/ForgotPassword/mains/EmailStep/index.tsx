"use client";
// libs
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
// types
import type { TForgotEmailValues } from "@/types/ForgotPassword";
// components
import { FieldGroup } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import EmailField from "@/components/EmailField";
// hooks
import { useForgotPassword } from "@/hooks";
// forms
import { forgotPasswordProps } from "@/forms/ForgotPassword/props";

const EmailStep = ({ onSent }: { onSent: (email: string) => void }) => {
  const methods = useForm<TForgotEmailValues>({
    mode: "onTouched",
    resolver: zodResolver(forgotPasswordProps.forgotEmailSchema),
    defaultValues: forgotPasswordProps.emailInitialValues
  });
  const { mutateAsync: sendOtp } = useForgotPassword();

  const onSubmit = async (values: TForgotEmailValues) => {
    try {
      await sendOtp(values);
      onSent(values.email);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="bg-card space-y-5 rounded-2xl border p-6 shadow-sm sm:p-8"
      >
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-bold">Forgot password</h1>
          <p className="text-muted-foreground text-sm">
            Enter your email and we&apos;ll send you a verification code.
          </p>
        </div>
        <FieldGroup className="gap-3">
          <EmailField />
          <Button
            type="submit"
            loading={methods.formState.isSubmitting}
            className="w-full cursor-pointer bg-blue-600 py-5 text-white hover:bg-blue-600/90"
          >
            Send code
          </Button>
        </FieldGroup>
      </form>
    </FormProvider>
  );
};

export default EmailStep;
