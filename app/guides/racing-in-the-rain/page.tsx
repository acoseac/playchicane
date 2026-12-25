import GuidePage, { guideMetadata } from "@/components/GuidePage";

export const metadata = guideMetadata("racing-in-the-rain");

const tyres = [
  { letter: "S", colour: "var(--soft)", name: "Slicks", when: "Dry road", why: "No grooves. The most grip there is, until there is water." },
  { letter: "I", colour: "var(--good)", name: "Intermediates", when: "Damp road, light rain", why: "Shallow grooves. The tyre for the time in between." },
  { letter: "W", colour: "var(--rain)", name: "Wets", when: "Heavy rain, standing water", why: "Deep grooves that throw the water out. They overheat on a drying road." },
];

export default function Page() {
  return (
    <GuidePage
      slug="racing-in-the-rain"
      answer="Slicks for a dry road, intermediates for a damp one, wets for heavy rain. Change when the road changes, not when the sky does, and try to do it on the same lap as a stop you had to make anyway."
      shot="road"
      alt="On the road in Chicane. Next stop, the United Kingdom, with a 32 percent chance of rain."
      inTheGame="In Chicane you see the rain coming, and you see which part of the circuit it reaches first. Your engineer has an opinion. So does your driver. You decide."
    >
      <h2>The three kinds of tyre</h2>
      {tyres.map((t) => (
        <div key={t.name} style={{ display: "flex", gap: 18, alignItems: "flex-start", margin: "22px 0" }}>
          <span className="tyre" style={{ color: t.colour, flex: "none" }} aria-hidden>
            {t.letter}
          </span>
          <div>
            <strong>
              {t.name}: {t.when.toLowerCase()}
            </strong>
            <p style={{ margin: "2px 0 0" }}>{t.why}</p>
          </div>
        </div>
      ))}
      <h2>When it starts to rain</h2>
      <ul>
        <li>
          <strong>A shower passes.</strong> If it is short and light, staying on slicks can win the race. It can also end it
          in the gravel.
        </li>
        <li>
          <strong>Real rain does not wait.</strong> Slicks on a properly wet road lose many seconds a lap. One lap of
          waiting can cost more than the stop.
        </li>
        <li>
          <strong>Part of the circuit can stay dry.</strong> On a long track it may pour at one end while the other is
          sunny. The whole lap is what counts.
        </li>
      </ul>
      <h2>When it dries</h2>
      <p>
        The road dries first where the cars drive, in a thin line. The first driver to go back to slicks is slow for a lap
        and then the fastest car on the track, or is in the wall. Watch the brave ones at the back: when one of them starts
        setting fast times, it is time.
      </p>
      <h2>Three mistakes everybody makes</h2>
      <ol>
        <li>Stopping for wets when intermediates were enough, and stopping again ten laps later.</li>
        <li>Waiting “one more lap” to be sure.</li>
        <li>Doing the same with both cars. With two, you can bet on both kinds of sky.</li>
      </ol>
    </GuidePage>
  );
}
