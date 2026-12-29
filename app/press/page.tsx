import type { Metadata } from "next";
import Image from "next/image";
import Film from "@/components/Film";
import { site } from "@/lib/site";
import { teams } from "@/lib/teams";

export const metadata: Metadata = {
  title: "Press kit",
  description: "Facts, descriptions, screenshots and artwork for Chicane: Racing Manager. Free to use when you write about the game.",
  alternates: { canonical: "/press/" },
};

const shots = [
  ["callbox", "A call during the race"],
  ["team", "Picking a team"],
  ["race", "The race"],
  ["safetycar", "The safety car"],
  ["lights", "Five red lights"],
  ["quali", "Qualifying"],
  ["setup", "The race plan"],
  ["factory", "The factory"],
  ["home", "The first screen"],
  ["evening", "After the race"],
  ["paper", "The paper on Monday"],
  ["road", "On the road"],
];

const wide = [
  ["ipad", "A race on iPad", 1200],
  ["ipad-hq", "The team’s headquarters on iPad", 1200],
  ["ipad-grid", "The starting grid on iPad", 1200],
  ["ipad-paper", "Monday’s paper on iPad", 1200],
  ["duo-open", "The race on an open iPhone Duo", 1126],
  ["duo-team", "Picking a team on an open iPhone Duo", 1126],
] as const;

const facts: [string, React.ReactNode][] = [
  ["Title", site.name],
  ["Made by", `${site.developer}, on their own`],
  ["Platform", `iPhone and iPad, ${site.platform}`],
  ["Genre", "Racing team management"],
  ["Set in", "1992, in an invented championship"],
  ["Price", "Free"],
  ["Adverts", "None"],
  ["Release", site.appStoreURL ? "Out now" : "Coming to the App Store"],
  ["Language", "English, with UK or US radio voices"],
  ["Contact", <a key="mail" href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>],
];

export default function Press() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Press kit</h1>
          <p className="lede">Use anything here when you write about Chicane. No need to ask. If something is missing, write to us.</p>
        </div>
      </header>
      <section>
        <div className="wrap split" style={{ alignItems: "start" }}>
          <dl className="facts">
            {facts.map(([k, v]) => (
              <div key={k} style={{ display: "contents" }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div>
            <Image
              src="/art/chicane-app-icon.webp"
              alt="The Chicane app icon: a bend at night, a streak of light and a red and white kerb."
              width={560}
              height={560}
              style={{ borderRadius: 48, maxWidth: 220, marginBottom: 24 }}
            />
            <a className="btn quiet" href="/art/chicane-app-icon-1024.png" download>
              Download the icon
            </a>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap prose" style={{ maxWidth: "var(--page)" }}>
          <div className="prose">
            <h2 style={{ marginTop: 0 }}>In one line</h2>
            <p className="short">It is 1992, you run a small racing team, and your driver says the tyres are gone.</p>
            <h2>In fifty words</h2>
            <p>
              Chicane is a racing team management game for iPhone and iPad. You run two drivers over an eighteen-race season in 1992,
              build the car and make the calls live from the pit wall. A race weekend takes about ten minutes, works
              offline, and is different every time.
            </p>
            <h2>In a hundred words</h2>
            <p>
              Chicane is a racing team management game built for iPhone, iPhone Duo and iPad. You never drive. You choose tyres, call pit stops,
              calm an angry driver and decide who is allowed to win. Rain can reach half the lap. A radio can die. A safety
              car can arrive one minute after you stopped.
            </p>
            <p>
              Under it is a simulation that follows its own rules: the same choices in the same race give the same result, and
              the game never helps or hurts you to make it exciting. Between races you travel by truck through sixteen
              countries, read the paper, find sponsors and build the next part.
            </p>
            <h2>About the names</h2>
            <p>
              Every team, driver, circuit and sponsor is invented. The game has no connection to any real racing series, team
              or organisation.
            </p>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap split flip">
          <div>
            <h2>The game being played</h2>
            <p className="lede">Half a minute, without sound: a call, a stop, a safety car, and the paper on Monday.</p>
            <div className="actions">
              <a className="btn quiet" href="/film/chicane.mp4" download>
                Download the film
              </a>
            </div>
          </div>
          <Film label="The game being played on an iPhone" />
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 30 }}>Screenshots</h2>
          <div className="shots">
            {shots.map(([file, label]) => (
              <figure key={file}>
                <a href={`/screenshots/${file}.webp`} download>
                  <Image src={`/screenshots/${file}.webp`} alt={label} width={724} height={1574} />
                </a>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 30 }}>iPad and iPhone Duo</h2>
          <div className="wide-shots">
            {wide.map(([file, label, height]) => (
              <figure key={file}>
                <a href={`/screenshots/${file}.webp`} download>
                  <Image className="screen" src={`/screenshots/${file}.webp`} alt={label} width={1600} height={height} loading="lazy" />
                </a>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 30 }}>The eleven teams</h2>
          <div className="badges">
            {teams.map((t) => (
              <figure key={t.id}>
                <a href={`/art/teams/${t.id}-badge.svg`} download>
                  <Image src={`/art/teams/${t.id}-badge.svg`} alt={`The badge of ${t.name}`} width={84} height={84} unoptimized />
                </a>
                <figcaption>{t.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
