// types
import type { Metadata } from "next";
// others
import {
  OG_BASE,
  OG_IMAGE,
  PRIVATE_ROBOTS,
  SITE_NAME,
  SITE_TAGLINE
} from "@/constants/seo";

const createPageMetadata = ({
  title,
  description,
  path,
  index = false
}: {
  title?: string;
  description: string;
  path?: string;
  index?: boolean;
}): Metadata => {
  const shareTitle = title
    ? `${title} · ${SITE_NAME}`
    : `${SITE_NAME} — ${SITE_TAGLINE}`;

  return {
    ...(title ? { title } : {}),
    description,
    ...(path ? { alternates: { canonical: path } } : {}),
    openGraph: {
      ...OG_BASE,
      title: shareTitle,
      description,
      images: [OG_IMAGE],
      ...(path ? { url: path } : {})
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [OG_IMAGE]
    },
    ...(index ? {} : { robots: PRIVATE_ROBOTS })
  };
};

export default createPageMetadata;
