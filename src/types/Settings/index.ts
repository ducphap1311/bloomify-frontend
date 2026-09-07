// libs
import { z } from "zod";
// forms
import { settingsProps } from "@/forms/Settings/props";

export type TChangePasswordValues = z.infer<
  typeof settingsProps.changePasswordSchema
>;
