import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CircuitMap from "@/components/CircuitMap";
import { circuits, day, passing, wear } from "@/lib/circuits";

export const metadata: Metadata = {
  title: "The eighteen circuits of the 1992 season",
  description:
    "Every circuit in Chicane: Racing Manager, with its map, its laps, its weather and how hard it is to pass. Eighteen invented tracks in sixteen countries.",
  alternates: { canonical: "/circuits/" },
};

export default function Circuits() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Eighteen circuits, sixteen countries</h1>
          <p className="lede">
            None of them exist. We made up every one, from the fast and open to the kind where you pass nobody all
            afternoon. Open one to see its map, its corners and its hills.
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
                  <CircuitMap points={c.points} ends={c.sectors} />
                </div>
                <h2 style={{ fontSize: "1.22rem", lineHeight: 1.2 }}>
                  <Link href={`/circuits/${c.id}/`}>{c.name}</Link>
                </h2>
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
