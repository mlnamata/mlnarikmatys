import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  /* The repo root holds a second app with its own lockfile — pin the
     workspace root here so Turbopack doesn't climb up to it. */
  turbopack: {
    root: fileURLToPath(new URL(".", import.meta.url)),
  },
  images: {
    /* Product photos will live in Supabase Storage (public buckets). */
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
