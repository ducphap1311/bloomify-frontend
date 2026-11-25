export const SITE_NAME = "Bloomify";

export const SITE_TAGLINE = "Your music, all in one place";

export const SITE_HOME_TITLE = `${SITE_NAME} - Music streaming`;

export const SITE_DESCRIPTION =
  "Stream millions of songs, build playlists, and keep every track you love in one place with Bloomify.";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} — ${SITE_TAGLINE}`
};

export const OG_BASE = {
  type: "website",
  siteName: SITE_NAME,
  locale: "en_US"
} as const;

export const PRIVATE_ROBOTS = { index: false, follow: true } as const;
