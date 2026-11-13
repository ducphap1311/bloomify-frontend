"use client";
// libs
import { useState } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
// types
import type { TGoogleSignInContext } from "@/types/SocialSignIn";
// dataSources
import { GOOGLE_CLIENT_ID } from "@/dataSources/SocialSignIn";
// components
import GoogleSignIn from "./mains/GoogleSignIn";

interface ISocialSignInProps {
  context: TGoogleSignInContext;
  promptOneTap?: boolean;
}

const SocialSignIn = ({
  context,
  promptOneTap = false
}: ISocialSignInProps) => {
  const [hasGoogleScriptFailed, setHasGoogleScriptFailed] = useState(false);

  if (!GOOGLE_CLIENT_ID || hasGoogleScriptFailed) return null;

  return (
    <GoogleOAuthProvider
      clientId={GOOGLE_CLIENT_ID}
      onScriptLoadError={() => setHasGoogleScriptFailed(true)}
    >
      <GoogleSignIn context={context} promptOneTap={promptOneTap} />
    </GoogleOAuthProvider>
  );
};

export default SocialSignIn;
