import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/cabinet";
import { CATEGORIES } from "@/data/fiches";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/honoraires/", "/contact/"];
  const situations = CATEGORIES.flatMap((c) => [`/${c.slug}/`, ...c.situations.map((x) => `/${c.slug}/${x.slug}/`)]);
  return [...pages, ...situations].map((p) => ({ url: SITE_URL + p }));
}
