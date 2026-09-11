// libs
import { Geist, Geist_Mono } from "next/font/google";
// types
import type { Metadata } from "next";
// components
import Providers from "./providers";
// others
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Bloomify",
  description:
    "Stream millions of songs, build playlists, and keep every track you love in one place with Bloomify."
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
};

export default RootLayout;
