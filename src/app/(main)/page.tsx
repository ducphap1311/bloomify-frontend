// types
import type { Metadata } from "next";
// components
import Home from "@/views/Home";
// others
import { SITE_DESCRIPTION } from "@/constants/seo";
import createPageMetadata from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  description: SITE_DESCRIPTION,
  path: "/",
  index: true
});

const HomePage = () => <Home />;

export default HomePage;
