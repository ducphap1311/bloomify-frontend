// libs
import { z } from "zod";
// others
import CONSTANTS from "@/constants";

const { USERNAME, EMAIL, PASSWORD, CONFIRM_PASSWORD } =
  CONSTANTS.FIELD_NAMES.SIGN_UP;
const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{8,}$/;

export const signUpSchema = z
  .object({
    [USERNAME]: z.string().min(3, "User name must be at least 3 characters"),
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
      ),
    [CONFIRM_PASSWORD]: z.string()
  })
  .refine((data) => data[PASSWORD] === data[CONFIRM_PASSWORD], {
    message: "Passwords do not match",
    path: [CONFIRM_PASSWORD]
  });
