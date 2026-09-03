// types
import type { Metadata } from "next";
// components
import SignIn from "@/views/SignIn";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in Bloomify for listening songs, create playlist"
};

const SignInPage = () => <SignIn />;

export default SignInPage;
