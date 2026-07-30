// libs
import { z } from "zod";
// forms
import { signInFormProps } from "@/forms/SignIn/props";

export type TLoginValues = z.infer<typeof signInFormProps.loginSchema>;
