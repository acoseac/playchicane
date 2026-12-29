import type { Metadata } from "next";
import { site } from "@/lib/site";

/** A page's title and description, for search and for a shared link. Next takes a page's
    `openGraph` whole: one without a picture would drop the site's own. */
export function page({ title, description, url, image = "/og.png", type = "website" }: {
  title: string;
  description: string;
  url: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type, siteName: site.shortName, title, description, url, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
