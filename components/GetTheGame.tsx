import Link from "next/link";
import { site } from "@/lib/site";

/**
 * The buttons that know whether the game is out yet. Until it is, there is
 * nothing to get, so the way further into the site is the main one.
 */
export default function GetTheGame({ href, children }: { href: string; children: React.ReactNode }) {
  if (!site.appStoreURL)
    return (
      <Link className="btn" href={href}>
        {children} <span aria-hidden>→</span>
      </Link>
    );
  return (
    <>
      <a className="btn" href={site.appStoreURL}>
        Get it on the App Store <span aria-hidden>→</span>
      </a>
      <Link className="btn quiet" href={href}>
        {children}
      </Link>
    </>
  );
}
