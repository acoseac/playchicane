import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Race strategy guides",
  description:
    "Race strategy in plain words: undercut and overcut, when to pit, tyres in the rain, and what to do behind the safety car.",
  alternates: { canonical: "/guides/" },
};

export default function Guides() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Race strategy, in plain words</h1>
          <p className="lede">Four short guides. No experience needed, and true for any circuit racing with pit stops.</p>
        </div>
      </header>
      <section>
        <div className="wrap grid two">
          {guides.map((g) => (
            <Link key={g.slug} className="card pictured" href={`/guides/${g.slug}/`}>
              <Image src={`/art/guides/${g.art}.webp`} alt="" width={1280} height={720} />
              <h2 style={{ fontSize: "1.5rem" }}>{g.title}</h2>
              <p>{g.line}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
