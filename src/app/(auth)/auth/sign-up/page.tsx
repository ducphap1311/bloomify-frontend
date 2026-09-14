// types
import type { Metadata } from "next";
// components
import SignUp from "@/views/SignUp";
// others
import createPageMetadata from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Sign up",
  description:
    "Create a free Bloomify account to save songs, build playlists and pick up where you left off.",
  path: "/auth/sign-up"
});

const SignUpPage = () => <SignUp />;

export default SignUpPage;
