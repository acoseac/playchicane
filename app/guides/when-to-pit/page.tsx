import Link from "next/link";
import GuidePage, { guideMetadata } from "@/components/GuidePage";

export const metadata = guideMetadata("when-to-pit");

/** Tyre pace over a stint: gentle, then the cliff. */
function Cliff() {
  return (
    <figure>
      <svg
        viewBox="0 0 640 250"
        width="100%"
        role="img"
        aria-label="A line showing time lost per lap. It rises slowly for most of the tyre's life, then bends sharply upwards."
      >
        <rect x={385} y={10} width={120} height={190} rx={12} fill="rgba(77,217,114,0.12)" />
        <path d="M30 196 C 200 190, 330 176, 440 150 S 560 70, 610 14" fill="none" stroke="var(--gold)" strokeWidth={6} strokeLinecap="round" />
        <line x1={30} x2={620} y1={200} y2={200} stroke="var(--raised)" strokeWidth={2} />
        <text x={445} y={40} fill="var(--good)" fontSize={22} fontWeight={700} textAnchor="middle">
          stop here
        </text>
        <text x={30} y={232} fill="var(--dim)" fontSize={21}>
          new tyres
        </text>
        <text x={620} y={232} fill="var(--dim)" fontSize={21} textAnchor="end">
          worn out
        </text>
        <text x={30} y={30} fill="var(--dim)" fontSize={21}>
          ↑ time lost each lap
        </text>
      </svg>
      <figcaption>A tyre fades slowly, and then all at once. Racers call the bend “the cliff”.</figcaption>
    </figure>
  );
}

export default function Page() {
  return (
    <GuidePage
      slug="when-to-pit"
      answer="Stop when your old tyres are about to lose more time than new ones would win back, and when there is a gap on the road to come out into. For most cars that is just before the tyres reach the end of their life."
      shot="setup"
      alt="The race plan in Chicane: soft, medium and hard tyres with the laps each one lasts, and a slider for the first pit stop with the likely rain marked on it."
      inTheGame="In Chicane you choose the tyres and the lap before the race, with the likely rain marked on the same line. Then the race starts, and you find out how long the plan lasts."
    >
      <h2>What a stop costs</h2>
      <p>
        Changing tyres takes a few seconds. Driving slowly down the pit lane takes many more. On a normal circuit a stop
        costs around twenty seconds in all. You only win that back if the new tyres are fast enough, for long enough.
      </p>
      <h2>What waiting costs</h2>
      <p>
        Tyres do not wear out evenly. They lose a little on every lap, and then suddenly a lot. One lap too early costs you
        a few tenths of a second. One lap too late can cost several seconds, and the car behind.
      </p>
      <Cliff />
      <h2>Soft, medium or hard?</h2>
      <table>
        <thead>
          <tr>
            <th>Tyre</th>
            <th>Good at</th>
            <th>Use it to</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Soft</td>
            <td>Speed, for a short time</td>
            <td>Gain places at the start, or attack at the end</td>
          </tr>
          <tr>
            <td>Medium</td>
            <td>A bit of both</td>
            <td>Keep your choices open</td>
          </tr>
          <tr>
            <td>Hard</td>
            <td>Lasting</td>
            <td>Make fewer stops and gain while others are in the pits</td>
          </tr>
        </tbody>
      </table>
      <h2>Four questions before you call the car in</h2>
      <ol>
        <li>Are the lap times getting slower? The clock knows before the driver does.</li>
        <li>Where will the car come out? Behind a slow queue is the worst place on the track.</li>
        <li>Can the new tyres reach the end, or do you need another stop?</li>
        <li>
          Is something coming? Rain or a <Link href="/guides/safety-car-strategy/">safety car</Link> can make one stop do
          the work of two.
        </li>
      </ol>
    </GuidePage>
  );
}
