import Link from "next/link";
import { Sectors } from "@/components/Nav";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-inner">
          <div className="mark">
            <b>Chicane</b>
            <Sectors />
          </div>
          <nav aria-label="The game">
            <h2>The game</h2>
            <Link href="/how-it-plays/">How it plays</Link>
            <Link href="/rules/">The rules</Link>
            <Link href="/teams/">Teams</Link>
            <Link href="/circuits/">Circuits</Link>
            <Link href="/offline-racing-manager/">Playing offline</Link>
            <Link href="/press/">Press kit</Link>
          </nav>
          <nav aria-label="Guides">
            <h2>Guides</h2>
            {guides.map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}/`}>
                {g.short}
              </Link>
            ))}
          </nav>
          <nav aria-label="Help">
            <h2>Help</h2>
            <Link href="/support/">Support</Link>
            <Link href="/privacy/">Privacy</Link>
            <a href={`mailto:${site.supportEmail}`}>Write to us</a>
          </nav>
        </div>
        <small>
          © {new Date().getFullYear()} {site.developer}. Every team, driver, circuit and sponsor in Chicane is
          invented. The game has no connection to any real racing series, team or organisation.
        </small>
      </div>
    </footer>
  );
}
