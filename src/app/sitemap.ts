import { DATA } from "@/data/resume";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: DATA.url, changeFrequency: "monthly", priority: 1 }];
}
