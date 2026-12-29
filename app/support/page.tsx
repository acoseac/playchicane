import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { questions } from "@/lib/help";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Help with Chicane: Racing Manager for iPhone and iPad. Answers to common questions, and an address where a person writes back.",
  alternates: { canonical: "/support/" },
};

export default function Support() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: questions.map((q) => ({
            "@type": "Question",
            name: q.title,
            acceptedAnswer: { "@type": "Answer", text: q.text },
          })),
        }}
      />
      <header className="page-head">
        <div className="wrap">
          <h1>How can we help?</h1>
          <p className="lede">The answers are in the game too, under Settings and then Help. They work with no signal.</p>
        </div>
      </header>
      <section>
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            {questions.map((q) => (
              <details key={q.title}>
                <summary>{q.title}</summary>
                <p>{q.text}</p>
              </details>
            ))}
          </div>
          <div className="card">
            <h2 style={{ fontSize: "1.6rem" }}>Still stuck?</h2>
            <p>Write to us. A person reads every message.</p>
            <div className="actions" style={{ marginTop: 22 }}>
              <a className="btn" href={`mailto:${site.supportEmail}?subject=${encodeURIComponent("Help with Chicane")}`}>
                Write to us <span aria-hidden>→</span>
              </a>
            </div>
            <p style={{ marginTop: 18 }}>
              <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
            </p>
            <h3 style={{ marginTop: 34 }}>If something broke</h3>
            <p>
              Tell us what you were doing, which iPhone or iPad you have, and the version from the bottom of Settings. A picture of
              the screen helps a lot.
            </p>
            <p>
              New to racing? Start with <Link href="/guides/when-to-pit/">when to pit</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
