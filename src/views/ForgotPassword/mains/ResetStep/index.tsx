"use client";
// libs
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
// types
import type { TResetPasswordValues } from "@/types/ForgotPassword";
// dataSources
import { EForgotPasswordStep } from "@/dataSources/ForgotPassword/enum";
// components
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import StepHeader from "../../components/StepHeader";
import NewPasswordField from "../../components/NewPasswordField";
import FormRootError from "../../components/FormRootError";
// hooks
import { useResetPassword } from "@/hooks";
// forms
import { forgotPasswordProps } from "@/forms/ForgotPassword/props";

const ResetStep = ({
  resetToken,
  onDone
}: {
  resetToken: string;
  onDone: () => void;
}) => {
  const methods = useForm<TResetPasswordValues>({
    mode: "onTouched",
    resolver: zodResolver(forgotPasswordProps.resetPasswordSchema),
    defaultValues: forgotPasswordProps.resetInitialValues
  });
  const { mutateAsync: resetPassword } = useResetPassword();

  const onSubmit = async ({ password }: TResetPasswordValues) => {
    try {
      await resetPassword({ resetToken, password });
      onDone();
    } catch {
      onDone();
      methods.setError("root", {
        message: "This reset session has expired. Please start over."
      });
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="bg-card space-y-5 rounded-2xl border p-8 shadow-sm"
      >
        <StepHeader step={EForgotPasswordStep.RESET} />

        <FieldGroup className="gap-3">
          <NewPasswordField name="password" label="New password" />
          <NewPasswordField
            name="confirmPassword"
            label="Confirm new password"
          />
          <FormRootError />
          <Button
            type="submit"
            loading={methods.formState.isSubmitting}
            className="w-full cursor-pointer bg-blue-600 py-5 text-white hover:bg-blue-600/90"
          >
            Reset password
          </Button>
        </FieldGroup>
      </form>
    </FormProvider>
  );
};

export default ResetStep;
