import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GetTheGame from "@/components/GetTheGame";
import Phone from "@/components/Phone";

export const metadata: Metadata = {
  title: "An offline racing manager game for iPhone and iPad",
  description:
    "Chicane is a racing manager game you can play with no internet: on a plane, on a train, in a tunnel. No ads, no account, a whole race weekend in about ten minutes, set in 1992.",
  alternates: { canonical: "/offline-racing-manager/" },
};

export default function Offline() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <h1>A racing manager you can play offline</h1>
          <p className="lede">
            On a plane, on a train, or somewhere with no signal. The whole game is on your iPhone or iPad: every race, every season.
          </p>
        </div>
      </header>
      <section>
        <div className="wrap split">
          <div className="prose">
            <h2 style={{ marginTop: 0 }}>No signal, no problem</h2>
            <p>
              Chicane does not need a server to run a race. Put your phone in aeroplane mode and you have the same game. If
              you want your careers on two devices, you can turn on iCloud. Nothing else uses the internet.
            </p>
            <h2>No account</h2>
            <p>
              Open it and pick your team. There is no sign-up and no password, and the game{" "}
              <Link href="/privacy/">collects nothing about you</Link>.
            </p>
            <h2>No ads</h2>
            <p>There are none, and there will be none. The sponsors on the cars are invented, and they pay you.</p>
            <h2>Made for short breaks</h2>
            <p>
              A weekend takes about ten minutes, and you can play it with one hand. If your stop comes up in the middle of
              the race, close the game. It waits for you on the same lap.
            </p>
          </div>
          <Phone shot="race" alt="A race in Chicane on an iPhone, with the 3D circuit and two driver panels." />
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap split flip">
          <div>
            <h2>And it starts in 1992</h2>
            <p className="lede">
              Start lights, pit boards, a radio that crackles, and trucks driving through the night to the next country. No
              computer tells you what to do. You have an engineer with a pencil.
            </p>
            <div className="actions">
              <GetTheGame href="/how-it-plays/">How it plays</GetTheGame>
            </div>
          </div>
          <Image
            src="/art/roads/italy.webp"
            alt="Two red team trucks on a road between vineyards in Italy."
            width={540}
            height={960}
            style={{ borderRadius: 24, maxHeight: 620, objectFit: "cover", width: "100%" }}
          />
        </div>
      </section>
    </>
  );
}
