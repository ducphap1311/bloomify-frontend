// libs
import { z } from "zod";
// others
import CONSTANTS from "@/constants";

const { EMAIL, PASSWORD } = CONSTANTS.FIELD_NAMES.SIGN_IN;

export const loginSchema = z.object({
  [EMAIL]: z.email("Email invalid"),
  [PASSWORD]: z.string().min(8, "Password must be at least 8 characters")
});
