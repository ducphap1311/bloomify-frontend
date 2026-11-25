// types
import type { Metadata } from "next";
// components
import Home from "@/views/Home";
// others
import {
  SITE_DESCRIPTION,
  SITE_HOME_TITLE,
  SITE_NAME,
  SITE_URL
} from "@/constants/seo";
import createPageMetadata from "@/lib/seo";

export const metadata: Metadata = {
  ...createPageMetadata({
    description: SITE_DESCRIPTION,
    path: "/",
    index: true
  }),
  title: { absolute: SITE_HOME_TITLE }
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: `${SITE_URL}/`
};

const HomePage = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(WEBSITE_JSON_LD).replace(/</g, "\\u003c")
      }}
    />
    <Home />
  </>
);

export default HomePage;
