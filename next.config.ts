import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "standalone",
  turbopack: {
    root: path.join(__dirname)
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: process.env.NEXT_PUBLIC_SONG_IMAGE_HOSTNAME || ""
      },
      {
        protocol: "https",
        hostname: process.env.NEXT_PUBLIC_AVATAR_IMAGE_HOSTNAME || "",
        pathname: process.env.NEXT_PUBLIC_AVATAR_IMAGE_PATHNAME || "/**",
        search: ""
      },
      {
        protocol: "https",
        hostname: process.env.NEXT_PUBLIC_GOOGLE_AVATAR_IMAGE_HOSTNAME || ""
      },
      {
        protocol: "https",
        hostname: process.env.NEXT_PUBLIC_S3_AVATAR_IMAGE_HOSTNAME || ""
      }
    ]
  }
};
export default nextConfig;
