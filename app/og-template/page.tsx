/**
 * The social card, 1200x630. Not linked and not in the sitemap: it exists so
 * the card is made with the site's own type. README says how to capture it.
 */
import { Sectors } from "@/components/Nav";

export const metadata = { title: "OG", robots: { index: false, follow: false } };

export default function OG() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 99, background: "#0b0b0c", overflow: "hidden" }}>
      <style>{`.nav, .footer, .skip { display: none !important; }`}</style>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/hero.webp" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(11,11,12,.92), rgba(11,11,12,.45) 48%, transparent 75%)" }} />
      <div style={{ position: "absolute", left: 68, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="mark" style={{ marginBottom: 40 }}>
          <b style={{ fontSize: 40, marginBottom: 12 }}>Chicane</b>
          <Sectors />
        </div>
        <p style={{ fontFamily: "var(--display)", fontVariationSettings: '"wght" 800', fontSize: 86, lineHeight: 0.98, letterSpacing: "-0.04em", margin: 0, maxWidth: 560 }}>
          You run the team.
        </p>
        <p style={{ fontSize: 28, color: "#dcdcdf", margin: "28px 0 0" }}>1992. Two drivers. Eighteen races.</p>
      </div>
    </div>
  );
}
