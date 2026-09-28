// libs
import type {
  GsiButtonConfiguration,
  IdConfiguration
} from "@react-oauth/google";
// types
import type { TGoogleSignInContext } from "@/types/SocialSignIn";

export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";

export const GOOGLE_BUTTON_MIN_WIDTH = 200;
export const GOOGLE_BUTTON_MAX_WIDTH = 400;

export const GOOGLE_ID_CONFIGURATION_BASE = {
  auto_select: false,
  itp_support: true,
  ux_mode: "popup"
} as const satisfies Partial<IdConfiguration>;

const GOOGLE_BUTTON_TEXT: Record<
  TGoogleSignInContext,
  GsiButtonConfiguration["text"]
> = {
  signin: "continue_with",
  signup: "signup_with"
};

export const clampGoogleButtonWidth = (width: number) =>
  Math.min(
    Math.max(Math.floor(width), GOOGLE_BUTTON_MIN_WIDTH),
    GOOGLE_BUTTON_MAX_WIDTH
  );

export const getGoogleButtonOptions = ({
  context,
  resolvedTheme,
  width
}: {
  context: TGoogleSignInContext;
  resolvedTheme: string | undefined;
  width: number;
}): GsiButtonConfiguration => ({
  type: "standard",
  size: "large",
  shape: "rectangular",
  logo_alignment: "left",
  text: GOOGLE_BUTTON_TEXT[context],
  theme: resolvedTheme === "dark" ? "filled_black" : "outline",
  width
});
