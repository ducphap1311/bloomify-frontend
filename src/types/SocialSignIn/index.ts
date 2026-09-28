// types
import type { ISignInResponse } from "../SignIn";

export type TGoogleSignInContext = "signin" | "signup";

export interface IGoogleSignInInput {
  credential: string;
}

export interface IGoogleSignInResponse extends ISignInResponse {
  linked: boolean;
}
