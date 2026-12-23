import type { MetadataRoute } from "next";
import { BIO, PROFILE } from "@/lib/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.name} — ${PROFILE.role}`,
    short_name: "M²",
    description: BIO.short,
    lang: "cs",
    start_url: "/",
    display: "standalone",
    background_color: "#F3F5F9",
    theme_color: "#F3F5F9",
    icons: [
      { src: "/icon", sizes: "96x96", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
