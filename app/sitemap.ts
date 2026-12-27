import type { MetadataRoute } from "next";
import { circuits } from "@/lib/circuits";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

/** Every real page. The OG template is deliberately absent: it isn't content. */
const routes = ["/", "/how-it-plays/", "/rules/", "/circuits/", "/offline-racing-manager/", "/guides/", "/support/", "/press/", "/privacy/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...routes, ...circuits.map((c) => `/circuits/${c.id}/`), ...guides.map((g) => `/guides/${g.slug}/`)];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
