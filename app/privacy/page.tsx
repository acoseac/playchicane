import type { Metadata } from "next";
import { privacy } from "@/lib/help";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Chicane: Racing Manager collects nothing about you. Your careers stay on your iPhone. The whole privacy policy, in plain words.",
  alternates: { canonical: "/privacy/" },
};

export default function Privacy() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Chicane collects nothing about you</h1>
          <p className="lede">Your careers stay on your iPhone. That is the short version. The rest of the page is the same thing in detail.</p>
        </div>
      </header>
      <section>
        <div className="wrap">
          <div className="prose">
            <h2 style={{ marginTop: 0 }}>The game</h2>
            {privacy.map((p) => (
              <div key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
            <h2>This website</h2>
            <p>
              No cookies, no analytics and no advertising. The site is hosted by Vercel, which handles the technical details
              every web request carries, such as your IP address and browser, to deliver pages and keep them safe. We do not
              use them to follow or recognise you.
            </p>
            <h2>Your rights</h2>
            <p>
              We hold nothing from the game, so there is nothing to show you or delete. If you wrote to us, you can ask what
              we have kept and have it deleted. Write to <a href={`mailto:${site.privacyEmail}`}>{site.privacyEmail}</a>.
            </p>
            <h2>If this changes</h2>
            <p>
              This page and the one in the game change first, before the game does, and the date below moves with them.
            </p>
            <p>
              Chicane is made by {site.developer}. Last changed on {site.privacyUpdated}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
