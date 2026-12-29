import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Bars from "@/components/Bars";
import GetTheGame from "@/components/GetTheGame";
import HomePaper from "@/components/HomePaper";
import JsonLd from "@/components/JsonLd";
import { circuit, inCountry } from "@/lib/circuits";
import { page } from "@/lib/page";
import { site } from "@/lib/site";
import { aboutTeam, team, teams } from "@/lib/teams";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => teams.map((t) => ({ slug: t.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = team((await params).slug);
  if (!t) return {};
  const title = `${t.name}: drivers, workshop and what the job asks`;
  const description = `${aboutTeam(t).line} ${t.name}, from ${inCountry(t.country)}, with ${t.drivers[0].name} and ${t.drivers[1].name}. An invented team you can run in ${site.name}.`;
  const url = `/teams/${t.id}/`;
  return page({ title, description, url, image: `/art/teams/${t.id}-share.jpg`, type: "article" });
}

const titles = (n: number) => (n === 0 ? "None yet" : `${n}`);

const ordinal = (n: number) => `${n}${["st", "nd", "rd"][n - 1] ?? "th"}`;

export default async function TeamPage({ params }: Props) {
  const t = team((await params).slug);
  if (!t) notFound();
  const words = aboutTeam(t);
  const at = teams.indexOf(t);
  const before = teams[(at + teams.length - 1) % teams.length];
  const after = teams[(at + 1) % teams.length];
  const home = t.home.map((id) => circuit(id)!);
  const facts: [string, React.ReactNode][] = [
    ["The owners want", t.asked],
    ["Money to start with", `£${t.budget} million`],
    ["Racing since", t.founded],
    ["Drivers’ titles", titles(t.titles.drivers)],
    ["Team titles", titles(t.titles.teams)],
    [
      home.length > 1 ? "Home races" : "Home race",
      home.length === 0 ? "None. Always a guest." : home.map((c) => (
        <Link key={c.id} href={`/circuits/${c.id}/`}>
          {c.name}
        </Link>
      )),
    ],
  ];
  const ranks: [string, number][] = [
    ["In the corners", t.car.corners],
    ["On the straights", t.car.straights],
    ["Not breaking down", t.car.lasting],
    ["Kind to its tyres", t.car.tyres],
  ];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Teams", item: `${site.url}/teams/` },
            { "@type": "ListItem", position: 2, name: t.name, item: `${site.url}/teams/${t.id}/` },
          ],
        }}
      />
      <header className="track-head">
        <Image src={`/art/teams/${t.id}.webp`} alt="" width={1344} height={756} priority decoding="sync" />
        <div className="wrap">
          <p className="crumbs">
            <Link href="/teams/">Teams</Link>
          </p>
          <Image className="badge" src={`/art/teams/${t.id}-badge.svg`} alt={`The badge of ${t.name}`} width={104} height={104} unoptimized />
          <h1>{t.name}</h1>
          <p className="lede">{words.line}</p>
          <p style={{ margin: "14px 0 0" }}>{t.country}</p>
        </div>
      </header>

      <section style={{ paddingTop: 32 }}>
        <div className="wrap split">
          <div>
            <h2>{t.job}</h2>
            <p className="lede" style={{ marginBottom: 28 }}>
              {words.story}
            </p>
            <Bars speed={t.speed} money={t.money} />
          </div>
          <dl className="facts team-facts">
            {facts.map(([name, value]) => (
              <div key={name} style={{ display: "contents" }}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap split flip">
          <div>
            <h2>Your car</h2>
            <p className="lede" style={{ marginBottom: 28 }}>
              This is how it starts the season, and where it ranks among the eleven. Build a new wing, and you will see it on
              the car.
            </p>
            <dl className="facts ranks">
              {ranks.map(([name, place]) => (
                <div key={name} style={{ display: "contents" }}>
                  <dt>{name}</dt>
                  <dd>{ordinal(place)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Image className="car" src={`/art/teams/${t.id}-car.webp`} alt={`The ${t.name} car in the game, in dark carbon with the team’s colour`} width={1206} height={660} loading="lazy" />
        </div>
      </section>

      <section style={{ background: "var(--bg-deep)" }}>
        <div className="wrap">
          <h2 style={{ marginBottom: 36 }}>Your two drivers</h2>
          <div className="drivers">
            {t.drivers.map((d, i) => (
              <figure key={d.id}>
                <Image src={`/art/drivers/${d.id}.webp`} alt={`${d.name} in the team’s overalls`} width={480} height={480} loading="lazy" />
                <figcaption>
                  <h3>{d.name}</h3>
                  <p>
                    {d.age}, from {d.from}
                  </p>
                  <p className="says">{words.drivers[i]}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <h2>The paper from home</h2>
            <p className="lede">
              Every Monday {t.paper.name} says what it thinks of you. Win, and you are a hero. Now try the other Sunday.
            </p>
          </div>
          <HomePaper paper={t.paper} />
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2>Take the job</h2>
          <p className="lede">
            {t.titles.teams === 0 && `${t.name} have never won the team title. `}The owners want one thing:{" "}
            {t.asked.replace(/^./, (l) => l.toLowerCase())}.
          </p>
          <div className="actions">
            <GetTheGame href="/how-it-plays/">See the game</GetTheGame>
          </div>
          <p className="soon" style={{ marginBottom: 56 }}>
            Free. No adverts. {t.name}, its drivers and its paper are invented.
          </p>
          <nav className="neighbours" aria-label="Other teams">
            <Link className="card" href={`/teams/${before.id}/`}>
              <small>{before.country}</small>
              <h3>← {before.name}</h3>
            </Link>
            <Link className="card" href={`/teams/${after.id}/`}>
              <small>{after.country}</small>
              <h3>{after.name} →</h3>
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}
