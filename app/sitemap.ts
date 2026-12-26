import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

/** Every real page. The OG template is deliberately absent: it isn't content. */
const routes = ["/", "/how-it-plays/", "/rules/", "/circuits/", "/offline-racing-manager/", "/guides/", "/support/", "/press/", "/privacy/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...routes, ...guides.map((g) => `/guides/${g.slug}/`)].map((path) => ({ url: `${site.url}${path}` }));
}
