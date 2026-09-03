import {
  forgotEmailSchema,
  otpSchema,
  resetPasswordSchema
} from "../validations";

export const forgotPasswordProps = {
  forgotEmailSchema,
  otpSchema,
  resetPasswordSchema,
  emailInitialValues: { email: "" },
  otpInitialValues: { otp: "" },
  resetInitialValues: { password: "", confirmPassword: "" }
};
