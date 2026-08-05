// libs
import { z } from "zod";
// forms
import { signInFormProps } from "@/forms/SignIn/props";

export type TSignInValues = z.infer<typeof signInFormProps.loginSchema>;

export interface ISignInResponse {
  email: string;
  accessToken: string;
}
