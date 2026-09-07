// libs
import { z } from "zod";
// forms
import { PASSWORD_REGEX, PASSWORD_RULE_MESSAGE } from "@/forms/shared/password";

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().nonempty("Current password is required"),
    password: z
      .string()
      .nonempty("New password is required")
      .regex(PASSWORD_REGEX, PASSWORD_RULE_MESSAGE),
    confirmPassword: z.string()
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
  })
  .refine((data) => data.password !== data.currentPassword, {
    message: "New password must be different from the current one",
    path: ["password"]
  });
