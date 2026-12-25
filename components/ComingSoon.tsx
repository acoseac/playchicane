import { site } from "@/lib/site";

/** One button that knows whether the game is out yet. */
export default function ComingSoon() {
  if (site.appStoreURL)
    return (
      <a className="btn" href={site.appStoreURL}>
        Get it on the App Store <span aria-hidden>→</span>
      </a>
    );
  return (
    <a
      className="btn"
      href={`mailto:${site.supportEmail}?subject=${encodeURIComponent("Tell me when Chicane is out")}`}
    >
      Tell me when it’s out <span aria-hidden>→</span>
    </a>
  );
}
