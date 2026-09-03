// libs
import { z } from "zod";
// dataSources
import { EForgotPasswordStep } from "@/dataSources/ForgotPassword/enum";
// forms
import { forgotPasswordProps } from "@/forms/ForgotPassword/props";

export interface IForgotPasswordState {
  step: EForgotPasswordStep;
  email: string;
  resetToken: string;
}

export type TForgotPasswordAction =
  | { type: "OTP_SENT"; email: string }
  | { type: "OTP_VERIFIED"; resetToken: string }
  | { type: "PASSWORD_RESET" };

export type TForgotEmailValues = z.infer<
  typeof forgotPasswordProps.forgotEmailSchema
>;
export type TOtpValues = z.infer<typeof forgotPasswordProps.otpSchema>;
export type TResetPasswordValues = z.infer<
  typeof forgotPasswordProps.resetPasswordSchema
>;

export type TForgotPasswordStep = "email" | "otp" | "reset" | "done";

export interface IVerifyOtpResponse {
  resetToken: string;
}
