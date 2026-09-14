// types
import type { Metadata } from "next";
// components
import SignIn from "@/views/SignIn";
// others
import createPageMetadata from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Sign in",
  description:
    "Sign in to Bloomify to play your playlists, liked songs and listening history.",
  path: "/auth/sign-in"
});

const SignInPage = () => <SignIn />;

export default SignInPage;
