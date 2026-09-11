// types
import type { Metadata } from "next";
// components
import Settings from "@/views/Settings";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your Bloomify account, sign-in details and password."
};

const SettingsPage = () => <Settings />;

export default SettingsPage;
