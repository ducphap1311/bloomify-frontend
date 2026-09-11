// types
import type { Metadata } from "next";
// components
import ForgotPassword from "@/views/ForgotPassword";

export const metadata: Metadata = {
  title: "Forgot password",
  description:
    "Reset your Bloomify password using a one-time code sent to your email."
};

const ForgotPasswordPage = () => <ForgotPassword />;

export default ForgotPasswordPage;
