import { DATA } from "@/data/resume";
import type { MetadataRoute } from "next";

// Open to search engines and AI assistants alike: being findable is the point of the site
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${DATA.url}/sitemap.xml`,
    host: DATA.url,
  };
}
