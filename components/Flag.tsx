import type { FlagName } from "@/lib/rules";

/** A flag as it is waved. The same drawing as the app (FlagArt). */
const cloth = "M4 8 C26 -4 44 22 68 8 L68 38 C44 52 26 26 4 38 Z";

export default function Flag({ flag }: { flag: FlagName }) {
  const id = `flag-${flag}`;
  return (
    <svg className="flag" viewBox="0 0 70 60" aria-hidden>
      <defs>
        <clipPath id={id}>
          <path d={cloth} />
        </clipPath>
        <linearGradient id={`${id}-fold`}>
          <stop offset="0.12" stopColor="#000" stopOpacity="0" />
          <stop offset="0.36" stopColor="#000" stopOpacity="0.32" />
          <stop offset="0.58" stopColor="#000" stopOpacity="0" />
          <stop offset="0.92" stopColor="#000" stopOpacity="0.24" />
        </linearGradient>
      </defs>
      <rect x="0" y="2" width="3.4" height="58" rx="1.7" fill="var(--faint)" />
      <g clipPath={`url(#${id})`}>
        <path d={cloth} className={`flag-${flag}`} />
        {flag === "black-and-white" && <path d="M68 0 V48 H4 Z" fill="var(--text)" />}
        {flag === "chequered" &&
          Array.from({ length: 24 }, (_, i) => [i % 6, Math.floor(i / 6)])
            .filter(([x, y]) => (x + y) % 2 === 0)
            .map(([x, y]) => <rect key={`${x}-${y}`} x={4 + x * 10.7} y={y * 12} width="10.7" height="12" fill="#0b0b0c" />)}
        <rect x="4" y="0" width="64" height="50" fill={`url(#${id}-fold)`} />
      </g>
      {flag === "black-and-white" && <path d={cloth} fill="none" stroke="var(--faint)" />}
    </svg>
  );
}
