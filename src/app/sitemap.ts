import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://web-portfolio-sand-eight.vercel.app",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
