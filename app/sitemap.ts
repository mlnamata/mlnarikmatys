import type { MetadataRoute } from "next";
import { PHOTOS, PROFILE_PATH, SITE_URL } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}${PROFILE_PATH}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
      // The portraits live on the profile page; listing them helps image search.
      images: PHOTOS.map((p) => `${SITE_URL}${p.src}`),
    },
  ];
}
