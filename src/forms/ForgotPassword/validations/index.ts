// libs
import { z } from "zod";
// forms
import { PASSWORD_REGEX, PASSWORD_RULE_MESSAGE } from "@/forms/shared/password";

export const forgotEmailSchema = z.object({
  email: z.email({
    error: (issue) =>
      issue.input === ""
        ? "Email is required"
        : "Please enter a valid email address"
  })
});

export const otpSchema = z.object({
  otp: z.string().regex(/^\d{6}$/, "Enter the 6-digit code")
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .nonempty("Password is required")
      .regex(PASSWORD_REGEX, PASSWORD_RULE_MESSAGE),
    confirmPassword: z.string()
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
  });
