import GuidePage, { guideMetadata } from "@/components/GuidePage";

export const metadata = guideMetadata("undercut-and-overcut");

/** Two cars, lap by lap: B stops first and comes out ahead. */
function Gap() {
  const row = (y: number, name: string, colour: string, stop: number) => (
    <g>
      <text x={0} y={y + 6} fill="var(--text)" fontSize={22} fontWeight={700}>
        {name}
      </text>
      <line x1={90} x2={620} y1={y} y2={y} stroke="var(--raised)" strokeWidth={12} strokeLinecap="round" />
      <line x1={stop} x2={620} y1={y} y2={y} stroke={colour} strokeWidth={12} strokeLinecap="round" />
      <circle cx={stop} cy={y} r={15} fill="#121212" stroke={colour} strokeWidth={4} />
      <text x={stop} y={y - 25} fill={colour} fontSize={21} fontWeight={700} textAnchor="middle">
        stops
      </text>
    </g>
  );
  return (
    <figure>
      <svg
        viewBox="0 0 640 200"
        width="100%"
        role="img"
        aria-label="A timeline. Car B stops on lap 20 and car A on lap 23. For three laps, B is on new tyres while A is on old ones."
      >
        <rect x={270} y={14} width={150} height={150} rx={14} fill="rgba(255,199,51,0.1)" />
        {row(58, "Car B", "var(--gold)", 270)}
        {row(130, "Car A", "var(--s2)", 420)}
        <text x={345} y={190} fill="var(--dim)" fontSize={21} textAnchor="middle">
          3 laps of new against old
        </text>
      </svg>
      <figcaption>The undercut lives in the gold part. Everything before and after it is equal.</figcaption>
    </figure>
  );
}

export default function Page() {
  return (
    <GuidePage
      slug="undercut-and-overcut"
      answer="An undercut is stopping before the car in front, and using new tyres to get ahead while it is still on old ones. An overcut is the opposite: staying out longer, and getting ahead while the other car is slow after its stop."
      shot="callbox"
      alt="A race in Chicane. The engineer says there are four laps left in the tyres and wants to stop. The map shows the place where the car would come back out."
      inTheGame="In Chicane, the map draws where your car would come back out before you call it in. Undercut the car ahead, or leave your driver out and hope the tyres hold."
    >
      <h2>How the undercut works</h2>
      <p>
        Say you are one second behind another car and cannot get past. Both of you still have to stop. You go in first. Now
        you have new tyres, and the other car has old ones. If new tyres are a second a lap faster, three laps give you
        three seconds. When the other car makes its own stop, it comes out behind you.
      </p>
      <Gap />
      <h3>It works best when</h3>
      <ul>
        <li>tyres wear quickly, so new ones are much faster than old ones;</li>
        <li>passing on the track is hard, so this is the only way through;</li>
        <li>you are close: about two seconds or less;</li>
        <li>there is a clear piece of road to come out into.</li>
      </ul>
      <h3>It goes wrong when</h3>
      <ul>
        <li>you come out behind slow cars, and the new tyres are wasted in a queue;</li>
        <li>the car ahead sees it coming and stops on the next lap;</li>
        <li>you stopped so early that your tyres are finished before the end.</li>
      </ul>

      <h2>How the overcut works</h2>
      <p>
        This time the other car stops first and you stay out. It works when new tyres are slow to warm up, or when the
        other car comes out into traffic. With nobody in front of you, you can finally drive at full speed. Do that for a
        few laps, make your stop, and you come out ahead.
      </p>
      <p>It suits circuits that are kind to tyres, cool days, and drivers who can keep an old set alive.</p>

      <h2>Which one should you choose?</h2>
      <table>
        <thead>
          <tr>
            <th>What you see</th>
            <th>What to try</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Tyres falling apart</td>
            <td>Undercut. Every lap you wait costs more.</td>
          </tr>
          <tr>
            <td>Tyres still good</td>
            <td>Overcut. Let the other car find the traffic.</td>
          </tr>
          <tr>
            <td>Slow cars where you would come out</td>
            <td>Wait a lap or two for a gap.</td>
          </tr>
          <tr>
            <td>A rival close behind you</td>
            <td>Think about stopping first, before they undercut you.</td>
          </tr>
        </tbody>
      </table>
    </GuidePage>
  );
}
