import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/personal";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/resume/Muhammad-Software-Engineer-Resume.pdf`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
