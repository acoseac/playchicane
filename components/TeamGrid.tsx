"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/** The game's own words for what the owners expect, shortened for a button. */
const groups = [
  ["All", null],
  ["Titles", "Fight for the title"],
  ["Podiums", "Fight for podiums"],
  ["Points", "Fight for points"],
  ["Underdogs", "Underdog"],
] as const;

type Card = { id: string; job: string; card: React.ReactNode };

/** The teams, all of them or only the ones with the job you want. `own` is the card for starting a team, which has no job yet. */
export default function TeamGrid({ cards, own }: { cards: Card[]; own: React.ReactNode }) {
  const [job, setJob] = useState<string | null>(null);
  const router = useRouter();
  const shown = cards.filter((c) => !job || c.job === job);
  return (
    <div className="wrap">
      <div className="pills" role="group" aria-label="Choose teams">
        {groups.map(([label, value]) => (
          <button key={label} type="button" aria-pressed={job === value} onClick={() => setJob(value)}>
            {label}
          </button>
        ))}
        <button type="button" className="pick" onClick={() => router.push(`/teams/${shown[Math.floor(Math.random() * shown.length)].id}/`)}>
          Pick one for me
        </button>
      </div>
      <p className="unseen" aria-live="polite">
        {`${shown.length} teams`}
      </p>
      <div className="teams">
        {shown.map((c) => (
          <div key={c.id} className="team-cell">
            {c.card}
          </div>
        ))}
        {!job && <div className="team-cell">{own}</div>}
      </div>
    </div>
  );
}
