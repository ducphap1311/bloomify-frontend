// libs
import { z } from "zod";
// others
import CONSTANTS from "@/constants";

const { EMAIL, PASSWORD } = CONSTANTS.FIELD_NAMES.SIGN_IN;
const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{8,}$/;

export const loginSchema = z.object({
  [EMAIL]: z.email({
    error: (issue) =>
      issue.input === ""
        ? "Email is required"
        : "Please enter a valid email address"
  }),
  [PASSWORD]: z
    .string()
    .nonempty("Password is required")
    .regex(
      PASSWORD_REGEX,
      "Password must be at least 8 characters and contain uppercase, lowercase, number and special character"
    )
});
