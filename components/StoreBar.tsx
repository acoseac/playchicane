"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

/** Pages for somebody who has the game already, or is not here for it. */
const quiet = ["/support/", "/privacy/", "/press/"];

/**
 * The way to the App Store, once the page's own button has scrolled away. It
 * leaves when that button, the call to answer or the foot of the page is in
 * view, and for good when it is closed. Nothing is stored: a new visit shows it again.
 */
export default function StoreBar() {
  const path = usePathname();
  const [isClosed, setClosed] = useState(false);
  const [isShown, setShown] = useState(false);

  useEffect(() => {
    if (isClosed || !site.appStoreURL || quiet.includes(path.replace(/\/?$/, "/"))) return;
    const inView = new Set<Element>();
    const update = () => setShown(window.scrollY > 500 && inView.size === 0);
    const watcher = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      }
      update();
    });
    for (const e of document.querySelectorAll(`main a[href="${site.appStoreURL}"], .call, .footer`)) watcher.observe(e);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      watcher.disconnect();
      window.removeEventListener("scroll", update);
      setShown(false);
    };
  }, [path, isClosed]);

  if (isClosed || !site.appStoreURL) return null;
  return (
    <aside className="store-bar" data-shown={isShown} inert={!isShown} aria-label="Get the game">
      <Image className="store-icon" src="/apple-touch-icon.png" alt="" width={44} height={44} unoptimized />
      <Image className="store-code" src="/art/app-store-qr.svg" alt="A code that opens the App Store page" width={104} height={104} unoptimized />
      <p>
        <b>Chicane</b>
        <span className="store-free">Free. No adverts.</span>
        <span className="store-point">Point your iPhone camera here. Free, no adverts.</span>
      </p>
      <a className="btn" href={site.appStoreURL}>
        Get it
      </a>
      <button type="button" aria-label="Close" onClick={() => setClosed(true)}>
        <span aria-hidden>×</span>
      </button>
    </aside>
  );
}
