import { pages } from "@/content/catalog";
import type { MetadataRoute } from "next";
import { origin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return origin
    ? ["/", ...pages.map((x) => x.path)].map((path) => ({ url: origin + path }))
    : [];
}
