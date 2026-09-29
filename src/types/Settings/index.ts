// libs
import { z } from "zod";
// forms
import { settingsProps } from "@/forms/Settings/props";

export type TChangePasswordValues = z.infer<
  typeof settingsProps.changePasswordSchema
>;

export type TSetPasswordValues = z.infer<
  typeof settingsProps.setPasswordSchema
>;
