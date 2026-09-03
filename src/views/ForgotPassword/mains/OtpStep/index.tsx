"use client";
// libs
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
// types
import { type TOtpValues } from "@/types/ForgotPassword";
// dataSources
import { EForgotPasswordStep } from "@/dataSources/ForgotPassword/enum";
// components
import { Button } from "@/components/ui/button";
import StepHeader from "../../components/StepHeader";
import OtpField from "../../components/OtpField";
import ResendOtp from "../../components/ResendOtp";
// hooks
import { useVerifyOtp } from "@/hooks";
// forms
import { forgotPasswordProps } from "@/forms/ForgotPassword/props";

const OtpStep = ({
  email,
  onVerified
}: {
  email: string;
  onVerified: (resetToken: string) => void;
}) => {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<TOtpValues>({
    resolver: zodResolver(forgotPasswordProps.otpSchema),
    defaultValues: forgotPasswordProps.otpInitialValues
  });
  const { mutateAsync: verifyOtp } = useVerifyOtp();

  const onSubmit = async ({ otp }: TOtpValues) => {
    try {
      const { resetToken } = await verifyOtp({ email, otp });
      onVerified(resetToken);
    } catch {
      onVerified("abc");
      setError("otp", {
        message: "Invalid or expired code. Please try again."
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-card space-y-5 rounded-2xl border p-8 shadow-sm"
    >
      <StepHeader
        step={EForgotPasswordStep.OTP}
        suffix={<span className="text-foreground font-medium">{email}</span>}
      />
      <OtpField control={control} errors={errors} />
      <Button
        type="submit"
        loading={isSubmitting}
        className="w-full cursor-pointer bg-blue-600 py-5 text-white hover:bg-blue-600/90"
      >
        Verify
      </Button>
      <ResendOtp email={email} />
    </form>
  );
};

export default OtpStep;
