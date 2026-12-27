/**
 * A circuit, drawn from the game's own layout. The shapes are generated, never
 * traced, which is why they can be drawn here at all.
 *
 * `cars` puts dots on it, lapping by CSS alone: the page still needs no script,
 * and under Reduce Motion they stand where they are.
 */
const sectors = ["var(--s1)", "var(--s2)", "var(--s3)"];

export default function CircuitMap({
  points,
  cars = [],
  corners = [],
  ends,
  label,
}: {
  points: number[][];
  cars?: { colour: string; seconds: number; at: number }[];
  /** The turns to number, each with the way out from its inside. */
  corners?: { apex: number[]; out: number[] }[];
  /** Where sectors one and two end, as shares of the lap. Thirds without them. */
  ends?: number[];
  label?: string;
}) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
  const [w, h] = [Math.max(...xs) - x0, Math.max(...ys) - y0];
  const k = 200 / Math.max(w, h);
  const at = points.map(([x, y]) => [(x - x0) * k, (y - y0) * k]);
  // Every layout point is the handle of a curve between its neighbours'
  // midpoints, so a corner is round however large the map is drawn.
  const xy = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const mid = (i: number) => {
    const [a, b] = [at[i % at.length], at[(i + 1) % at.length]];
    return xy((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  };
  const path = (from: number, to: number) => {
    let d = `M${mid(from)}`;
    for (let i = from + 1; i <= to; i++) d += `Q${xy(at[i % at.length][0], at[i % at.length][1])} ${mid(i)}`;
    return d;
  };
  const whole = path(0, at.length);
  const cuts = [0, ...(ends ?? [1 / 3, 2 / 3]).map((end) => Math.round(end * at.length)), at.length];
  // A number stands straight out from its corner, or the nearest way round
  // from that with no road under it. The same search as the app's.
  const badges: { x: number; y: number; room: number }[] = [];
  for (const { apex, out } of corners) {
    const [ax, ay] = [(apex[0] - x0) * k, (apex[1] - y0) * k];
    let best = { x: ax, y: ay, room: -1 };
    for (const degrees of [0, 30, -30, 60, -60, 150, -150, 180]) {
      const [c, s] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
      const [x, y] = [ax + (out[0] * c - out[1] * s) * 15, ay + (out[0] * s + out[1] * c) * 15];
      const road = Math.min(...at.map((p) => Math.hypot(p[0] - x, p[1] - y)));
      // Nor may it cover another number.
      const room = Math.min(road, ...badges.map((b) => Math.hypot(b.x - x, b.y - y) * 0.78));
      if (room > best.room) best = { x, y, room };
      if (room >= 12.75) break;
    }
    badges.push(best);
  }
  const edge = corners.length ? 24 : 10;
  const across = Math.atan2(at[1][1] - at[0][1], at[1][0] - at[0][0]) + Math.PI / 2;
  return (
    <svg
      className="lap"
      viewBox={`${-edge} ${-edge} ${(w * k + edge * 2).toFixed(1)} ${(h * k + edge * 2).toFixed(1)}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d={whole} fill="none" stroke="var(--raised)" strokeWidth={12} strokeLinejoin="round" />
      {sectors.map((c, i) => (
        <path
          key={c}
          d={path(cuts[i], cuts[i + 1])}
          fill="none"
          stroke={c}
          strokeWidth={5}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ))}
      {corners.length > 0 && (
        <line
          x1={at[0][0] - Math.cos(across) * 8}
          y1={at[0][1] - Math.sin(across) * 8}
          x2={at[0][0] + Math.cos(across) * 8}
          y2={at[0][1] + Math.sin(across) * 8}
          stroke="var(--text)"
          strokeWidth={3}
        />
      )}
      {badges.map((b, i) => (
        <g key={i}>
          <circle className="still" cx={b.x} cy={b.y} r={7} fill="var(--bg)" stroke="var(--faint)" strokeWidth={0.8} />
          <text x={b.x} y={b.y + 2.8} fill="var(--text)" fontSize={8} fontWeight={700} textAnchor="middle">
            {i + 1}
          </text>
        </g>
      ))}
      {cars.map((car, i) => (
        <circle
          key={i}
          r={car.colour === "var(--gold)" ? 5.5 : 4}
          fill={car.colour}
          stroke="#121212"
          strokeWidth={1.5}
          style={{
            offsetPath: `path("${whole}")`,
            offsetDistance: `${car.at * 100}%`,
            animationDuration: `${car.seconds}s`,
            animationDelay: `${-car.at * car.seconds}s`,
          }}
        />
      ))}
    </svg>
  );
}
