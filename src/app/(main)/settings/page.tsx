// types
import type { Metadata } from "next";
// components
import Settings from "@/views/Settings";
// others
import createPageMetadata from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Settings",
  description: "Manage your Bloomify account, sign-in details and password.",
  path: "/settings"
});

const SettingsPage = () => <Settings />;

export default SettingsPage;
