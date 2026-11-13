import type { NextConfig } from "next";
import path from "path";

type TRemotePattern = Exclude<
  NonNullable<NonNullable<NextConfig["images"]>["remotePatterns"]>[number],
  URL
>;

const httpsPattern = (
  hostname: string | undefined,
  options: Omit<TRemotePattern, "protocol" | "hostname"> = {}
): TRemotePattern[] =>
  hostname ? [{ protocol: "https", hostname, ...options }] : [];

const nextConfig: NextConfig = {
  output: "standalone",
  turbopack: {
    root: path.join(__dirname)
  },
  images: {
    remotePatterns: [
      ...httpsPattern(process.env.NEXT_PUBLIC_SONG_IMAGE_HOSTNAME),
      ...httpsPattern(process.env.NEXT_PUBLIC_AVATAR_IMAGE_HOSTNAME, {
        pathname: process.env.NEXT_PUBLIC_AVATAR_IMAGE_PATHNAME || "/**",
        search: ""
      }),
      ...httpsPattern(process.env.NEXT_PUBLIC_GOOGLE_AVATAR_IMAGE_HOSTNAME),
      ...httpsPattern(process.env.NEXT_PUBLIC_S3_AVATAR_IMAGE_HOSTNAME)
    ]
  }
};
export default nextConfig;
