// libs
import { z } from "zod";
// others
import CONSTANTS from "@/constants";

const { USERNAME, EMAIL, PASSWORD, CONFIRM_PASSWORD } =
  CONSTANTS.FIELD_NAMES.SIGN_UP;

export const signUpSchema = z
  .object({
    [USERNAME]: z.string().min(3, "User name must be at least 3 characters"),
    [EMAIL]: z.email("Email is invalid"),
    [PASSWORD]: z.string().min(8, "Password must be at least 8 characters"),
    [CONFIRM_PASSWORD]: z.string()
  })
  .refine((data) => data[PASSWORD] === data[CONFIRM_PASSWORD], {
    message: "Password do not match",
    path: [CONFIRM_PASSWORD]
  });
