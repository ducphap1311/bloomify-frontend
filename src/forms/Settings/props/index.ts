// forms
import { changePasswordSchema } from "../validations";

export const settingsProps = {
  changePasswordSchema,
  changePasswordInitialValues: {
    currentPassword: "",
    password: "",
    confirmPassword: ""
  }
};
