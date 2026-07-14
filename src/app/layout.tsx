// libs
import { Geist, Geist_Mono } from "next/font/google";
// types
import type { Metadata } from "next";
// components
import Header from "@/components/Header";
import Providers from "./providers";
import Player from "@/components/Player";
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
  description: "Bloomify audio player"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Player />
        </Providers>
      </body>
    </html>
  );
}
