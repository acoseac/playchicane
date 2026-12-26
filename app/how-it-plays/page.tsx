import type { Metadata } from "next";
import Link from "next/link";
import GetTheGame from "@/components/GetTheGame";
import Phone from "@/components/Phone";

export const metadata: Metadata = {
  title: "How it plays: a race weekend, step by step",
  description:
    "Practice, qualifying, the race and the road to the next one. How a ten-minute race weekend works in Chicane, the racing team management game for iPhone.",
  alternates: { canonical: "/how-it-plays/" },
};

const steps = [
  {
    title: "Friday: find the car",
    text: "Your driver tells you what the car does wrong. You pick a fix and send them out again. Three tries.",
    shot: "factory",
    alt: "The factory in Chicane, with the car as a 3D model.",
  },
  {
    title: "Saturday: find a gap",
    text: "Three rounds, and the slowest go home. Go early on a dirty track, or late and hope nobody spins in front of you.",
    shot: "quali",
    alt: "Qualifying in Chicane, with a driver nine hundredths of a second short.",
  },
  {
    title: "Sunday: hold your nerve",
    text: "You set the pace, call the stops and tell your drivers what to do. They do not always like it. When something happens, a card comes up and the clock starts.",
    shot: "race",
    alt: "A race in Chicane: a 3D circuit and two driver panels.",
  },
  {
    title: "Monday: open the paper",
    text: "Then it is back on the road. Read what they wrote, talk to a driver who is angry with you, find a sponsor, build a new wing.",
    shot: "paper",
    alt: "Monday morning in Chicane: a newspaper, a lamp, a cup of coffee and a croissant.",
  },
];

export default function HowItPlays() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>A race weekend in ten minutes</h1>
          <p className="lede">
            You own a small team with big neighbours. You do not drive. You decide everything else.
          </p>
        </div>
      </header>
      {steps.map((s, i) => (
        <section key={s.title} style={i ? { paddingTop: 0 } : undefined}>
          <div className={i % 2 ? "wrap split flip" : "wrap split"}>
            <div>
              <h2>{s.title}</h2>
              <p className="lede">{s.text}</p>
            </div>
            <Phone shot={s.shot} alt={s.alt} />
          </div>
        </section>
      ))}
      <section style={{ background: "var(--bg-deep)" }}>
        <div className="wrap">
          <div className="head">
            <h2>Eighteen races, two titles</h2>
            <p className="lede">
              One for your best driver, one for the team. Sooner or later those two want different things, and you have to
              choose.
            </p>
          </div>
          <div className="grid">
            <div className="card">
              <h3>Your drivers remember</h3>
              <p>Swap them once too often and one of them stops being polite on the radio.</p>
            </div>
            <div className="card">
              <h3>Your car grows</h3>
              <p>A better car looks like a better car, and your sponsors paint their names on it.</p>
            </div>
            <div className="card">
              <h3>Your story stays</h3>
              <p>Trophies, rivals, and the race at that circuit where it all went wrong last year.</p>
            </div>
          </div>
          <div className="actions" style={{ marginTop: 48 }}>
            <GetTheGame href="/circuits/">See the circuits</GetTheGame>
            <Link className="btn quiet" href="/rules/">
              Read the rules
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
