// libs
import { z } from "zod";
// others
import CONSTANTS from "@/constants";

const { EMAIL, PASSWORD } = CONSTANTS.FIELD_NAMES.SIGN_IN;

export const loginSchema = z.object({
  [EMAIL]: z.email({
    error: (issue) =>
      issue.input === ""
        ? "Email is required"
        : "Please enter a valid email address"
  }),
  [PASSWORD]: z.string().nonempty("Password is required")
});
