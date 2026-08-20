// types
import type { Metadata } from "next";
// components
import SignUp from "@/views/SignUp";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Sign up Bloomify for creating account"
};

const SignUpPage = () => <SignUp />;

export default SignUpPage;
