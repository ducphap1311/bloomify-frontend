// types
import type { Metadata } from "next";
// components
import SignUp from "@/views/SignUp";

export const metadata: Metadata = {
  title: "Sign up",
  description:
    "Create a free Bloomify account to save songs, build playlists and pick up where you left off."
};

const SignUpPage = () => <SignUp />;

export default SignUpPage;
