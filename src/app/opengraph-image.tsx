// libs
import { ImageResponse } from "next/og";
// others
import { SITE_NAME, SITE_TAGLINE } from "@/constants/seo";

export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const Image = () =>
  new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        backgroundImage: "linear-gradient(135deg, #3b82f6 0%, #7c3aed 100%)",
        color: "white",
        fontFamily: "sans-serif"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 112,
            height: 112,
            borderRadius: 28,
            background: "rgba(255,255,255,0.16)",
            border: "3px solid rgba(255,255,255,0.45)",
            fontSize: 68,
            fontWeight: 700
          }}
        >
          B
        </div>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2 }}>
          {SITE_NAME}
        </div>
      </div>
      <div
        style={{
          fontSize: 38,
          color: "rgba(255,255,255,0.92)",
          textAlign: "center",
          maxWidth: 880
        }}
      >
        {SITE_TAGLINE}
      </div>
    </div>,
    size
  );

export default Image;
