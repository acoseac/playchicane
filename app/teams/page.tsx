import Image from "next/image";
import Link from "next/link";
import Bars from "@/components/Bars";
import GetTheGame from "@/components/GetTheGame";
import TeamGrid from "@/components/TeamGrid";
import { aboutTeam, teams } from "@/lib/teams";
import { page } from "@/lib/page";

export const metadata = page({
  title: "The eleven teams you can run",
  description:
    "Every team in Chicane: Racing Manager: where it works, who drives, how much money it has and what the owners want from you. Or start your own.",
  url: "/teams/",
});

export default function Teams() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>Eleven teams need a boss</h1>
          <p className="lede">
            Each has its own country, workshop, drivers and money. The rich ones want titles. The poor ones just want to
            see you try. Pick one, or start your own.
          </p>
        </div>
      </header>
      <section>
        <TeamGrid
          cards={teams.map((t, i) => ({
            id: t.id,
            job: t.job,
            card: (
              <article className="team">
                <div className="team-photo" style={{ borderColor: t.colour }}>
                  <Image src={`/art/teams/${t.id}-small.webp`} alt="" width={760} height={428} loading={i < 3 ? "eager" : "lazy"} />
                  <Image className="badge" src={`/art/teams/${t.id}-badge.svg`} alt="" width={64} height={64} unoptimized />
                </div>
                <div className="team-words">
                  <h2>
                    <Link href={`/teams/${t.id}/`}>{t.name}</Link>
                  </h2>
                  <p className="place">{t.country}</p>
                  <p>{aboutTeam(t).line}</p>
                  <Bars speed={t.speed} money={t.money} />
                </div>
              </article>
            ),
          }))}
          own={
            <article className="team">
              <div className="team-photo" style={{ borderColor: "var(--gold)" }}>
                <Image src="/art/teams/your-own-small.webp" alt="" width={760} height={428} loading="lazy" />
              </div>
              <div className="team-words">
                <h2>Your own team</h2>
                <p className="place">Any flag, or none</p>
                <p>Name it, paint it, choose its drivers. Then find out how hard this is.</p>
              </div>
            </article>
          }
        />
        <div className="wrap actions">
          <GetTheGame href="/how-it-plays/">See the game</GetTheGame>
        </div>
      </section>
    </>
  );
}
