"use client";
// libs
import { useEffect, useRef, useState } from "react";
import { GoogleLogin, useGoogleOAuth } from "@react-oauth/google";
import { useTheme } from "next-themes";
// types
import type { TGoogleSignInContext } from "@/types/SocialSignIn";
// dataSources
import {
  GOOGLE_ID_CONFIGURATION_BASE,
  clampGoogleButtonWidth,
  getGoogleButtonOptions
} from "@/dataSources/SocialSignIn";
// components
import SocialSignInDivider from "../../components/SocialSignInDivider";
import GoogleButtonFrame from "../../components/GoogleButtonFrame";
// hooks
import { useSignInRedirect, useSignInWithGoogle } from "@/hooks";

interface IGoogleSignInProps {
  inModal: boolean;
  context: TGoogleSignInContext;
  promptOneTap: boolean;
}

const GoogleSignIn = ({
  inModal,
  context,
  promptOneTap
}: IGoogleSignInProps) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const [buttonWidth, setButtonWidth] = useState<number | null>(null);
  const { scriptLoadedSuccessfully } = useGoogleOAuth();
  const { resolvedTheme } = useTheme();
  const { mutate: signInWithGoogle, isPending } = useSignInWithGoogle();
  const redirectAfterSignIn = useSignInRedirect(inModal);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const observer = new ResizeObserver(([entry]) =>
      setButtonWidth(clampGoogleButtonWidth(entry.contentRect.width))
    );
    observer.observe(frame);

    return () => observer.disconnect();
  }, []);

  const canRenderButton = buttonWidth !== null && resolvedTheme !== undefined;

  return (
    <>
      <SocialSignInDivider />
      <GoogleButtonFrame
        ref={frameRef}
        isReady={scriptLoadedSuccessfully && canRenderButton}
        isPending={isPending}
      >
        {buttonWidth !== null && resolvedTheme !== undefined && (
          <GoogleLogin
            {...GOOGLE_ID_CONFIGURATION_BASE}
            {...getGoogleButtonOptions({
              context,
              resolvedTheme,
              width: buttonWidth
            })}
            context={context}
            useOneTap={promptOneTap}
            containerProps={{ className: "flex justify-center" }}
            onSuccess={({ credential }) => {
              if (!credential) return;

              signInWithGoogle(
                { credential },
                { onSuccess: redirectAfterSignIn }
              );
            }}
          />
        )}
      </GoogleButtonFrame>
    </>
  );
};

export default GoogleSignIn;
