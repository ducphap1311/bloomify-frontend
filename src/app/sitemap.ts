// types
import type { MetadataRoute } from "next";
// others
import { SITE_URL } from "@/constants/seo";

const sitemap = (): MetadataRoute.Sitemap => [
  {
    url: SITE_URL,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1
  }
];

export default sitemap;
