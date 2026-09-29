// libs
import { z } from "zod";
// forms
import { PASSWORD_REGEX, PASSWORD_RULE_MESSAGE } from "@/forms/shared/password";
// others
import CONSTANTS from "@/constants";

const { CURRENT_PASSWORD, PASSWORD, CONFIRM_PASSWORD } =
  CONSTANTS.FIELD_NAMES.SETTINGS;

export const changePasswordSchema = z
  .object({
    [CURRENT_PASSWORD]: z.string().nonempty("Current password is required"),
    [PASSWORD]: z
      .string()
      .nonempty("New password is required")
      .regex(PASSWORD_REGEX, PASSWORD_RULE_MESSAGE),
    [CONFIRM_PASSWORD]: z.string()
  })
  .refine((data) => data[PASSWORD] === data[CONFIRM_PASSWORD], {
    message: "Passwords do not match",
    path: [CONFIRM_PASSWORD]
  })
  .refine((data) => data[PASSWORD] !== data[CURRENT_PASSWORD], {
    message: "New password must be different from the current one",
    path: [PASSWORD]
  });

export const setPasswordSchema = z
  .object({
    [PASSWORD]: z
      .string()
      .nonempty("Password is required")
      .regex(PASSWORD_REGEX, PASSWORD_RULE_MESSAGE),
    [CONFIRM_PASSWORD]: z.string()
  })
  .refine((data) => data[PASSWORD] === data[CONFIRM_PASSWORD], {
    message: "Passwords do not match",
    path: [CONFIRM_PASSWORD]
  });
