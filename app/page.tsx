import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CircuitMap from "@/components/CircuitMap";
import Film from "@/components/Film";
import GetTheGame from "@/components/GetTheGame";
import JsonLd from "@/components/JsonLd";
import Phone from "@/components/Phone";
import circuits from "@/lib/circuits.json";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const cars = [
  { colour: "var(--gold)", seconds: 17, at: 0.31 },
  { colour: "var(--gold)", seconds: 17.6, at: 0.2 },
  { colour: "#fff", seconds: 16.8, at: 0.42 },
  { colour: "#fff", seconds: 17.2, at: 0.36 },
  { colour: "#fff", seconds: 17.9, at: 0.12 },
  { colour: "#fff", seconds: 18.1, at: 0.05 },
];

const shots = [
  { shot: "home", title: "Your team", line: "Pick up where you left off.", alt: "The first screen of Chicane: the team’s red trucks in a wet paddock, and people with umbrellas." },
  { shot: "quali", title: "Saturday", line: "Half a second short. Again?", alt: "Qualifying. The ten fastest go through, and both of your drivers are below the line." },
  { shot: "lights", title: "Five red lights", line: "Hold your breath.", alt: "Five red start lights over the circuit." },
  { shot: "safetycar", title: "The race", line: "Two cars. Both yours. One has no radio.", alt: "The race behind the safety car: a 3D street circuit round a town, and a panel for each of your two drivers. One panel shows a pit board, because the radio is dead." },
  { shot: "evening", title: "That evening", line: "The mechanics are still at it.", alt: "After the race: two mechanics at work behind the car, and a driver tells you how it went." },
  { shot: "paper", title: "Monday", line: "Somebody else is on the front page.", alt: "Monday’s newspaper on a table. The winner is on the front page." },
  { shot: "factory", title: "The factory", line: "Turn the car. Then make it faster.", alt: "The factory: your car as a 3D model, with a new wing on the way." },
  { shot: "road", title: "The road", line: "Next stop, another country.", alt: "The team's trucks on the road to the next race." },
];

export default function Home() {
  const lap = circuits.find((c) => c.id === "drakemoor")!;
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            alternateName: site.shortName,
            url: `${site.url}/`,
          },
          {
            "@context": "https://schema.org",
            "@type": "VideoGame",
            name: site.name,
            url: `${site.url}/`,
            image: `${site.url}/og.png`,
            description:
              "A racing team management game for iPhone and iPad, set in 1992. Run two drivers over an eighteen-race season, build the car and make the calls on race day.",
            genre: ["Racing management", "Sports management", "Strategy"],
            gamePlatform: ["iPhone", "iPad"],
            operatingSystem: site.platform,
            applicationCategory: "GameApplication",
            playMode: "SinglePlayer",
            inLanguage: "en",
            ...(site.appStoreURL && {
              installUrl: site.appStoreURL,
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD", url: site.appStoreURL },
            }),
            author: { "@type": "Person", name: site.developer },
          },
        ]}
      />

      <section className="hero">
        <div className="hero-art">
          <Image src="/art/hero.webp" alt="" width={1920} height={1080} priority decoding="sync" />
        </div>
        <div className="wrap hero-inner">
          <h1>You run the team.</h1>
          <p className="lede">
            It is 1992. You have two drivers, two cars and eighteen races. A racing manager game for iPhone and iPad.
          </p>
          <div className="actions">
            <GetTheGame href="/how-it-plays/">How it plays</GetTheGame>
          </div>
          <p className="soon">{site.appStoreURL ? "Free. No adverts." : "Coming to the App Store."}</p>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <h2>“Box this lap.”</h2>
            <p className="lede">
              That is how you tell a driver to stop for new tyres. Yours is thirteenth, with five laps left in the old ones.
              The map shows where the car would come back out: eighteenth. You have a few seconds.
            </p>
            <p className="lede">
              That is the whole game. You never touch the wheel. You make the calls, and then you live with them.
            </p>
          </div>
          <Film label="The game being played: the engineer calls the car in, it stops for tyres, the safety car comes out, the paper on Monday, the car in the factory, and five red lights." />
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap head">
          <h2>One weekend, about ten minutes</h2>
        </div>
        <div className="rail" tabIndex={0} role="region" aria-label="Pictures from the game">
          {shots.map((s) => (
            <figure key={s.shot}>
              <Phone shot={s.shot} alt={s.alt} />
              <figcaption>
                <b>{s.title}</b>
                {s.line}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap split flip">
          <div>
            <h2>Pick your team. Keep your job.</h2>
            <p className="lede">
              Take the favourites, or the last row of the grid, or start a team of your own. Eleven countries, eleven
              workshops, and never the same money.
            </p>
            <p className="lede">
              Your owners want a result. Give them a better one, and a bigger team may call. Miss it two years running, and
              you are looking for work.
            </p>
            <div className="actions">
              <Link className="btn quiet" href="/teams/">
                Meet the eleven teams
              </Link>
            </div>
          </div>
          <Phone shot="team" alt="Picking a team: each card shows a workshop, a badge, and how much speed and money come with it." />
        </div>
      </section>

      <section className="band">
        <Image src="/art/road-wide.webp" alt="Two red race trucks on a mountain road at dusk." width={1920} height={1080} />
        <div className="band-words">
          <div className="wrap">
            <h2>Sixteen countries by truck</h2>
            <p className="lede" style={{ color: "#e6e6e8" }}>
              Between races you travel, read the paper, talk to your drivers and spend money you do not have.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split flip">
          <div>
            <h2>No two races are the same</h2>
            <p className="lede">
              Rain on half the lap. A radio that dies at the worst moment. A safety car just after you stopped. Once, a dog.
            </p>
            <p className="lede">
              You usually get a warning and a choice. The game never cheats to make it exciting.
            </p>
            <div className="actions">
              <Link className="btn quiet" href="/circuits/">
                See all eighteen circuits
              </Link>
            </div>
          </div>
          <figure className="lap-figure">
            <CircuitMap points={lap.points} cars={cars} label={`${lap.name}, ${lap.country}, with six cars lapping it`} />
            <figcaption>{lap.name}. The gold dots are your two cars.</figcaption>
          </figure>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="head">
            <h2>A bigger pit wall</h2>
            <p className="lede">
              On an iPad you see the whole circuit, the order and both cars at once. An iPhone Duo does it open, closed, or
              standing on the table.
            </p>
          </div>
          <figure className="device">
            <Image
              src="/screenshots/ipad.webp"
              alt="A race on an iPad: the 3D circuit, a call from the engineer and both cars on one screen."
              width={1600}
              height={1200}
              className="screen"
            />
            <figcaption>iPad</figcaption>
          </figure>
          <div className="duo">
            <figure className="device">
              <Image
                src="/screenshots/duo-open.webp"
                alt="The race on an open iPhone Duo: the circuit fills the screen, with both cars underneath."
                width={1600}
                height={1126}
                className="screen"
              />
              <figcaption>iPhone Duo, open</figcaption>
            </figure>
            <figure className="device">
              <Image
                src="/screenshots/duo-closed.webp"
                alt="The same race on a closed iPhone Duo, with the controls down one side."
                width={724}
                height={1053}
                className="screen"
              />
              <figcaption>iPhone Duo, closed</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--bg-deep)" }}>
        <div className="wrap split">
          <div>
            <h2>Yours, wherever you are</h2>
            <p className="lede">
              No ads. Plays offline, with no account. It does not collect anything about you. Nothing you can buy
              will ever make your car faster.
            </p>
            <div className="actions">
              <Link className="btn quiet" href="/offline-racing-manager/">
                Playing offline
              </Link>
              <Link className="btn quiet" href="/privacy/">
                Privacy
              </Link>
            </div>
          </div>
          <Image
            src="/art/trophy.webp"
            alt="A gold trophy from the game: a cup leaning on a block of glass."
            width={700}
            height={899}
            style={{ margin: "0 auto", maxWidth: 330, width: "100%" }}
          />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <h2>Learn to think like a pit wall</h2>
            <p className="lede">Short guides to race strategy. Useful on Sunday, whatever you watch.</p>
          </div>
          <div className="grid two">
            {guides.map((g) => (
              <Link key={g.slug} className="card pictured" href={`/guides/${g.slug}/`}>
                <Image src={`/art/guides/${g.art}.webp`} alt="" width={1280} height={720} />
                <h3>{g.short}</h3>
                <p>{g.line}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
