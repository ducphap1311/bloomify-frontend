// types
import type { Metadata } from "next";
// components
import SignIn from "@/views/SignIn";

export const metadata: Metadata = {
  title: "Sign in",
  description:
    "Sign in to Bloomify to play your playlists, liked songs and listening history."
};

const SignInPage = () => <SignIn />;

export default SignInPage;
