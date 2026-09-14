// types
import type { Metadata } from "next";
// components
import ForgotPassword from "@/views/ForgotPassword";
// others
import createPageMetadata from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Forgot password",
  description:
    "Reset your Bloomify password using a one-time code sent to your email.",
  path: "/auth/forgot-password"
});

const ForgotPasswordPage = () => <ForgotPassword />;

export default ForgotPasswordPage;
