const colours = ["var(--s1)", "var(--s2)", "var(--s3)"];

/**
 * One number round one lap, from the start line to the start line, in the
 * colours of the map. Drawn on the server at two shapes, so a phone gets
 * writing it can read without a script.
 */
export default function LapChart(props: {
  title: string;
  label: string;
  values: number[];
  ends: number[];
  corners: number[];
  max: number;
  step: number;
  unit: string;
  km: number;
}) {
  return (
    <figure className="lapchart">
      <h3>
        {props.title} <span>{props.unit}</span>
      </h3>
      <Plot {...props} width={1080} height={250} font={15} shape="wide" />
      <Plot {...props} width={360} height={200} font={12} shape="narrow" />
    </figure>
  );
}

function Plot({
  label, values, ends, corners, max, step, km, width, height, font, shape,
}: Parameters<typeof LapChart>[0] & { width: number; height: number; font: number; shape: "wide" | "narrow" }) {
  const [left, top, bottom] = [font * 3, font * 1.8, height - font * 2];
  const x = (share: number) => left + share * (width - left - 8);
  const y = (v: number) => bottom - (v / max) * (bottom - top);
  const loop = [...values, values[0]];
  const dots = loop.map((v, i) => [x(i / values.length), y(v)]);
  const cuts = [0, ...ends.map((e) => Math.round(e * values.length)), values.length];
  const line = (from: number, to: number) =>
    dots.slice(from, to + 1).map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join("L");
  const ticks = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step);
  const kms = Array.from({ length: Math.floor(km) + 1 }, (_, i) => i).filter((n) => x(n / km) < width - font * 2);
  // On a phone, two close corners would print one number over the other.
  let last = -99;
  const named = corners.map((at) => {
    const show = x(at) - last > font * 1.5;
    if (show) last = x(at);
    return show;
  });
  return (
    <svg className={shape} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={left} x2={width - 8} y1={y(t)} y2={y(t)} stroke="var(--line)" />
          <text x={left - 8} y={y(t) + font * 0.35} fill="var(--dim)" fontSize={font} textAnchor="end">
            {t}
          </text>
        </g>
      ))}
      {corners.map((at, i) => (
        <g key={i}>
          <line x1={x(at)} x2={x(at)} y1={top} y2={bottom} stroke="var(--line)" strokeDasharray="3 5" />
          {named[i] && (
            <text x={x(at)} y={top - font * 0.7} fill="var(--dim)" fontSize={font} fontWeight={650} textAnchor="middle">
              {i + 1}
            </text>
          )}
        </g>
      ))}
      {colours.map((c, i) => (
        <g key={c}>
          <path d={`M${line(cuts[i], cuts[i + 1])}L${dots[cuts[i + 1]][0]} ${bottom}L${dots[cuts[i]][0]} ${bottom}Z`} fill={c} opacity={0.13} />
          <path d={`M${line(cuts[i], cuts[i + 1])}`} fill="none" stroke={c} strokeWidth={2.5} strokeLinejoin="round" />
        </g>
      ))}
      {kms.map((n) => (
        <text key={n} x={x(n / km)} y={height - font * 0.4} fill="var(--faint)" fontSize={font} textAnchor={n ? "middle" : "start"}>
          {n ? `${n} km` : "Start"}
        </text>
      ))}
    </svg>
  );
}
