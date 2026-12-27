import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Phone from "@/components/Phone";
import { guide, guides, type Guide } from "@/lib/guides";
import { site } from "@/lib/site";

export function guideMetadata(slug: Guide["slug"]): Metadata {
  const g = guide(slug);
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guides/${slug}/` },
    openGraph: { type: "article", title: g.title, description: g.description, url: `/guides/${slug}/`, images: ["/og.png"] },
  };
}

/** A guide: the short answer first, then why, then how it feels in the game. */
export default function GuidePage({
  slug,
  answer,
  shot,
  alt,
  inTheGame,
  children,
}: {
  slug: Guide["slug"];
  answer: string;
  shot: string;
  alt: string;
  inTheGame: string;
  children: React.ReactNode;
}) {
  const g = guide(slug);
  const url = `${site.url}/guides/${slug}/`;
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.title,
            description: g.description,
            datePublished: g.published,
            image: `${site.url}/art/guides/${g.art}.webp`,
            author: { "@type": "Person", name: site.developer },
            mainEntityOfPage: url,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Guides", item: `${site.url}/guides/` },
              { "@type": "ListItem", position: 2, name: g.title, item: url },
            ],
          },
        ]}
      />
      <header className="page-head">
        <div className="wrap">
          <p className="crumbs">
            <Link href="/guides/">Guides</Link>
          </p>
          <h1>{g.title}</h1>
        </div>
      </header>
      <section>
        <article className="wrap prose" style={{ maxWidth: "var(--page)" }}>
          <div className="prose">
            <Image className="guide-art" src={`/art/guides/${g.art}.webp`} alt="" width={1280} height={720} priority decoding="sync" />
            <p className="short">{answer}</p>
            {children}
          </div>
        </article>
      </section>
      <section style={{ background: "var(--bg-deep)" }}>
        <div className="wrap split">
          <div>
            <h2>Now make the call yourself</h2>
            <p className="lede">{inTheGame}</p>
            <div className="actions">
              <Link className="btn" href="/how-it-plays/">
                See the game <span aria-hidden>→</span>
              </Link>
            </div>
            <h3 style={{ marginTop: 56 }}>Read next</h3>
            <ul style={{ paddingLeft: 20 }}>
              {guides
                .filter((other) => other.slug !== slug)
                .map((other) => (
                  <li key={other.slug}>
                    <Link href={`/guides/${other.slug}/`}>{other.title}</Link>
                  </li>
                ))}
            </ul>
          </div>
          <Phone shot={shot} alt={alt} />
        </div>
      </section>
    </>
  );
}
