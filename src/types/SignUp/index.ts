// libs
import { z } from "zod";
// forms
import { signUpProps } from "@/forms/SignUp/props";

export type TSignUpValues = z.infer<typeof signUpProps.signUpSchema>;
