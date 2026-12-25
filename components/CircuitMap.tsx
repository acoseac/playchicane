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
  label,
}: {
  points: number[][];
  cars?: { colour: string; seconds: number; at: number }[];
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
  const third = Math.round(at.length / 3);
  return (
    <svg
      className="lap"
      viewBox={`-10 -10 ${(w * k + 20).toFixed(1)} ${(h * k + 20).toFixed(1)}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d={whole} fill="none" stroke="var(--raised)" strokeWidth={12} strokeLinejoin="round" />
      {sectors.map((c, i) => (
        <path
          key={c}
          d={path(i * third, i === 2 ? at.length : (i + 1) * third)}
          fill="none"
          stroke={c}
          strokeWidth={5}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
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
