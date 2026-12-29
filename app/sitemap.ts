import type { MetadataRoute } from "next";
import { circuits } from "@/lib/circuits";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";
import { teams } from "@/lib/teams";

/** Every real page. The OG template is deliberately absent: it isn't content. */
const routes = ["/", "/how-it-plays/", "/rules/", "/teams/", "/circuits/", "/offline-racing-manager/", "/guides/", "/support/", "/press/", "/privacy/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...routes, ...teams.map((t) => `/teams/${t.id}/`), ...circuits.map((c) => `/circuits/${c.id}/`), ...guides.map((g) => `/guides/${g.slug}/`)];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
