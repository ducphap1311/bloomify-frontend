// types
import type { MetadataRoute } from "next";
// others
import { SITE_URL } from "@/constants/seo";

const robots = (): MetadataRoute.Robots => ({
  rules: {
    userAgent: "*",
    allow: "/"
  },
  sitemap: `${SITE_URL}/sitemap.xml`,
  host: SITE_URL
});

export default robots;
