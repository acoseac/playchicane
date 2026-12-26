import type { Metadata } from "next";
import Link from "next/link";
import Flag from "@/components/Flag";
import { car, flags, penalties, points, pointsNote, promise, rounds, roundsNote, spirit } from "@/lib/rules";

export const metadata: Metadata = {
  title: "The rules: points, flags and penalties",
  description:
    "The rules of the championship in Chicane: Racing Manager on one page. Points, qualifying, what each flag means and what a mistake costs.",
  alternates: { canonical: "/rules/" },
};

const metals = ["gold", "silver", "bronze"];

export default function Rules() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>The rules</h1>
          <p className="lede">{promise}</p>
        </div>
      </header>

      <section className="rules">
        <div className="wrap rules-pair">
          <div>
            <h2>Points</h2>
            <ol className="points">
              {points.map((value, i) => (
                <li key={value} className={metals[i]}>
                  <b>{value}</b>
                  <i style={{ height: 14 + value * 12.5 }} />
                  <span>{i + 1}</span>
                </li>
              ))}
            </ol>
            <p>{pointsNote}</p>
          </div>
          <div>
            <h2>Qualifying</h2>
            <ol className="rounds">
              {rounds.map((count, i) => (
                <li key={count}>
                  <b>{count}</b>
                  <span>Round {i + 1}</span>
                </li>
              ))}
            </ol>
            <p>{roundsNote}</p>
          </div>
        </div>
      </section>

      <section className="rules" style={{ background: "var(--bg-deep)" }}>
        <div className="wrap">
          <h2>Flags</h2>
          <ul className="rule-list">
            {flags.map((f) => (
              <li key={f.flag}>
                <Flag flag={f.flag} />
                <div>
                  <small>{f.name}</small>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rules">
        <div className="wrap">
          <h2>Penalties</h2>
          <ul className="rule-list">
            {penalties.map((p) => (
              <li key={p.title}>
                <div className="price">
                  <b aria-hidden={p.price === "?"}>{p.price}</b>
                  <span>{p.unit}</span>
                </div>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rules" style={{ background: "var(--bg-deep)" }}>
        <div className="wrap">
          <h2>The car</h2>
          <div className="grid two" style={{ marginTop: 32 }}>
            {car.map((c) => (
              <div className="card" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
          <p className="lede" style={{ marginTop: 40 }}>
            {spirit} They are in the game too, under Settings. New to racing? Start with{" "}
            <Link href="/guides/when-to-pit/">when to pit</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
