import type { Metadata } from "next";
import Image from "next/image";
import CircuitMap from "@/components/CircuitMap";
import circuits from "@/lib/circuits.json";

export const metadata: Metadata = {
  title: "The eighteen circuits of the 1992 season",
  description:
    "Every circuit in Chicane: Racing Manager, with its map, its laps, its weather and how hard it is to pass. Eighteen invented tracks in sixteen countries.",
  alternates: { canonical: "/circuits/" },
};

const passing = (n: number) => (n >= 75 ? "Very hard to pass" : n >= 55 ? "Hard to pass" : n >= 42 ? "Some passing" : "Easy to pass");
const wear = (n: number) => (n >= 65 ? "eats tyres" : n >= 50 ? "wears tyres" : "kind to tyres");

/** The same rule as SeasonDate.swift: the first race two Sundays into March, then every second week. */
function day(round: number) {
  const march = new Date(Date.UTC(1992, 2, 1));
  const toSunday = (7 - march.getUTCDay()) % 7;
  const d = new Date(Date.UTC(1992, 2, 1 + toSunday + 7 + (round - 1) * 14));
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(d);
}

export default function Circuits() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Eighteen circuits, sixteen countries</h1>
          <p className="lede">
            None of them exist. We made up every one, from the fast and open to the kind where you pass nobody all
            afternoon.
          </p>
        </div>
      </header>
      <section>
        <div className="wrap circuits">
          {circuits.map((c) => (
            <article className="circuit" key={c.id}>
              <Image src={`/art/roads/${c.road}.webp`} alt="" width={540} height={960} loading="lazy" />
              <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <p className="date">{day(c.round)}</p>
                <div className="shape">
                  <CircuitMap points={c.points} />
                </div>
                <h2 style={{ fontSize: "1.22rem", lineHeight: 1.2 }}>{c.name}</h2>
                <p>
                  {c.country}, {c.laps} laps
                </p>
                <p>
                  {passing(c.passing)}, {wear(c.wear)}. Rain {c.rain}%.
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
