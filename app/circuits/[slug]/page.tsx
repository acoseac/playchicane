import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CircuitMap from "@/components/CircuitMap";
import GetTheGame from "@/components/GetTheGame";
import JsonLd from "@/components/JsonLd";
import LapChart from "@/components/LapChart";
import { about, circuit, circuits, day, inCountry, lapTime, metres, passing, suits, wear } from "@/lib/circuits";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => circuits.map((c) => ({ slug: c.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = circuit((await params).slug);
  if (!c) return {};
  const title = `${c.name}: track map, corners and lap data`;
  const description = `${about(c).line} ${c.name} in ${inCountry(c.country)}: ${c.km} km, ${c.laps} laps, ${c.top} km/h, ${c.climb} metres of hill and a ${c.rain}% chance of rain.`;
  const url = `/circuits/${c.id}/`;
  return { title, description, alternates: { canonical: url }, openGraph: { type: "article", title, description, url }, twitter: { card: "summary_large_image", title, description } };
}

export default async function CircuitPage({ params }: Props) {
  const c = circuit((await params).slug);
  if (!c) notFound();
  const words = about(c);
  const url = `${site.url}/circuits/${c.id}/`;
  const before = circuits[(c.round + circuits.length - 2) % circuits.length];
  const after = circuits[c.round % circuits.length];
  const facts = [
    ["One lap", `${c.km} km`],
    ["The race", `${c.laps} laps, ${Math.round(c.laps * c.km)} km`],
    ["A typical lap", lapTime(c.lapSeconds)],
    ["Top speed", `${c.top} km/h`],
    ["Slowest corner", `${c.slowest} km/h`],
    ["Lowest to highest point", `${c.climb} metres`],
    ["Above the sea", `${metres(c.altitude)} metres`],
    ["Chance of rain", `${c.rain}%`],
    ["A pit stop costs", `about ${c.stop} seconds`],
    ["Suits a car that is", suits(c.corneringMatters)],
    ["Passing", passing(c.passing)],
    ["Tyres", wear(c.wear).replace(/^./, (l) => l.toUpperCase())],
  ];
  const turns = c.corners.map((t) => t.at);
  const tall = Math.max(20, Math.ceil(c.climb / 20) * 20);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Circuits", item: `${site.url}/circuits/` },
            { "@type": "ListItem", position: 2, name: c.name, item: url },
          ],
        }}
      />
      <header className="track-head">
        <Image src={`/art/roads/${c.road}.webp`} alt="" width={540} height={960} priority />
        <div className="wrap">
          <p className="crumbs">
            <Link href="/circuits/">Circuits</Link>
          </p>
          <h1>{c.name}</h1>
          <p className="lede">{words.line}</p>
          <p style={{ margin: "14px 0 0" }}>
            {c.country}. Race {c.round} of {circuits.length}, {day(c.round, true)}.
          </p>
        </div>
      </header>

      <section style={{ paddingTop: 32 }}>
        <div className="wrap track">
          <div>
            <CircuitMap points={c.points} ends={c.sectors} corners={c.corners} label={`Map of ${c.name} with ${c.corners.length} numbered corners.`} />
            <p className="key">
              {["Sector 1", "Sector 2", "Sector 3"].map((name, i) => (
                <span key={name}>
                  <i style={{ background: `var(--s${i + 1})` }} />
                  {name}
                </span>
              ))}
              <span>
                <i style={{ background: "var(--text)" }} />
                Start
              </span>
            </p>
          </div>
          <dl className="facts">
            {facts.map(([name, value]) => (
              <FactRow key={name} name={name} value={value} />
            ))}
          </dl>
        </div>
      </section>

      <section style={{ background: "var(--bg-deep)" }}>
        <div className="wrap">
          <div className="grid two" style={{ marginBottom: 56 }}>
            <div>
              <h2>The lap</h2>
              <p className="lede">{words.lap}</p>
            </div>
            <div>
              <h2>The race</h2>
              <p className="lede">{words.race}</p>
            </div>
          </div>
          <LapChart
            title="Speed round the lap"
            label={`Speed round one lap of ${c.name}: from ${c.slowest} to ${c.top} km/h.`}
            values={c.speeds}
            ends={c.sectors}
            corners={turns}
            max={350}
            step={100}
            unit="km/h"
            km={c.km}
          />
          <LapChart
            title="Hills"
            label={`Height round one lap of ${c.name}: ${c.climb} metres between the lowest and the highest point.`}
            values={c.heights}
            ends={c.sectors}
            corners={turns}
            max={tall}
            step={tall / (tall % 40 === 0 ? 4 : 2)}
            unit="metres above the lowest point"
            km={c.km}
          />
          <details>
            <summary>Corner by corner</summary>
            <div className="scroll" style={{ padding: "0 22px 10px" }}>
              <table>
                <thead>
                  <tr>
                    <th>Corner</th>
                    <th>From the start</th>
                    <th>Slowest speed</th>
                  </tr>
                </thead>
                <tbody>
                  {c.corners.map((t, i) => (
                    <tr key={t.at}>
                      <td>{i + 1}</td>
                      <td>{(t.at * c.km).toFixed(1)} km</td>
                      <td>{t.kph} km/h</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </section>

      <section>
        <div className="wrap">
          <h2>Race here yourself</h2>
          <p className="lede">
            {c.name} is invented, like every circuit in {site.name}. The numbers are the ones the game races with. New to
            strategy? Read <Link href="/guides/when-to-pit/">when to pit</Link>
            {c.rain >= 30 && (
              <>
                {" "}
                and <Link href="/guides/racing-in-the-rain/">racing in the rain</Link>
              </>
            )}
            .
          </p>
          <div className="actions" style={{ marginBottom: 56 }}>
            <GetTheGame href="/how-it-plays/">See the game</GetTheGame>
          </div>
          <nav className="neighbours" aria-label="Other circuits">
            <Link className="card" href={`/circuits/${before.id}/`}>
              <small>{c.round === 1 ? "Last race" : "Race before"}</small>
              <h3>{before.name}</h3>
            </Link>
            <Link className="card" href={`/circuits/${after.id}/`}>
              <small>{c.round === circuits.length ? "First race" : "Next race"}</small>
              <h3>{after.name}</h3>
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}

function FactRow({ name, value }: { name: string; value: string }) {
  return (
    <>
      <dt>{name}</dt>
      <dd>{value}</dd>
    </>
  );
}
