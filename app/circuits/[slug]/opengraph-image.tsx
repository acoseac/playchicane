import { ImageResponse } from "next/og";
import { about, circuit, circuits } from "@/lib/circuits";

export const alt = "A circuit in Chicane: Racing Manager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => circuits.map((c) => ({ slug: c.id }));

/** The card a shared link shows: the shape, the name, three numbers. */
export default async function Card({ params }: { params: Promise<{ slug: string }> }) {
  const c = circuit((await params).slug)!;
  const xs = c.points.map((p) => p[0]);
  const ys = c.points.map((p) => p[1]);
  const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
  const k = 440 / Math.max(Math.max(...xs) - x0, Math.max(...ys) - y0);
  const at = c.points.map(([x, y]) => `${((x - x0) * k + 20).toFixed(0)} ${((y - y0) * k + 20).toFixed(0)}`);
  const cuts = [0, ...c.sectors.map((e) => Math.round(e * at.length)), at.length];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#121212", color: "#f5f5f5", padding: 70, gap: 60 }}>
        <svg width={480} height={480} viewBox="0 0 480 480">
          <path d={`M${at.join("L")}Z`} fill="none" stroke="#262628" strokeWidth={30} strokeLinejoin="round" />
          {["#f2b21b", "#2e9bea", "#2bc4b0"].map((colour, i) => (
            <path key={colour} d={`M${[...at, at[0]].slice(cuts[i], cuts[i + 1] + 1).join("L")}`} fill="none" stroke={colour} strokeWidth={12} strokeLinejoin="round" />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 64, lineHeight: 1.05 }}>{c.name}</div>
          <div style={{ display: "flex", fontSize: 32, color: "#b4b4b8", marginTop: 22 }}>{about(c).line}</div>
          <div style={{ display: "flex", fontSize: 32, color: "#ffc733", marginTop: 34 }}>{`${c.km} km, ${c.laps} laps, ${c.top} km/h`}</div>
          <div style={{ display: "flex", fontSize: 26, color: "#929298", marginTop: 60 }}>Chicane: Racing Manager</div>
        </div>
      </div>
    ),
    size,
  );
}
