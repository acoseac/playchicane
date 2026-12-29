"use client";

import { useState } from "react";
import type { Team } from "@/lib/teams";

/** A team's own newspaper, as the game prints it (HomePaperCard), after a good Sunday or a bad one. Each paper gives its mark in its own way. */
export default function HomePaper({ paper }: { paper: Team["paper"] }) {
  const [day, setDay] = useState<"good" | "bad">("good");
  const story = paper[day];
  const lines = paper.habit === "heroAndFault" ? story.extra.split(/ (?=Fault:)/) : [story.extra];
  return (
    <div>
      <div className="pills" role="group" aria-label="Which Sunday">
        {(["good", "bad"] as const).map((d) => (
          <button key={d} type="button" aria-pressed={d === day} onClick={() => setDay(d)}>
            {d === "good" ? "Good Sunday" : "Bad Sunday"}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <article key={day} className={`home-paper ${paper.habit}`}>
          <p className="masthead">{paper.name}</p>
          <h3>{story.headline}</h3>
          <p>{story.body}</p>
          <div className="verdict">
            <Mark habit={paper.habit} mark={story.mark} />
            <p>
              {lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}

/** 1 is the best and 6 the worst, whatever way the paper prints it. */
function Mark({ habit, mark }: { habit: string; mark: number }) {
  if (habit === "school") return <Figure value={mark} under="1 is best" />;
  if (habit === "outOfTen") return <Figure value={[9, 8, 6, 5, 4, 3][mark - 1]} under="out of 10" />;
  if (habit === "dice") {
    const face = 7 - mark;
    const spots = [[2, 2], [1, 1], [3, 3], [1, 3], [3, 1], [1, 2], [3, 2]];
    const shown = face % 2 ? [0] : [];
    for (let pair = 1; pair < face; pair += 2) shown.push(pair, pair + 1);
    return (
      <svg viewBox="0 0 40 40" width="44" height="44" role="img" aria-label={`The dice shows ${face}`}>
        <rect x="1" y="1" width="38" height="38" rx="8" fill="currentColor" />
        {shown.map((i) => (
          <circle key={i} cx={spots[i][0] * 10} cy={spots[i][1] * 10} r="3.6" fill="var(--newsprint)" />
        ))}
      </svg>
    );
  }
  if (habit === "light") {
    const lit = mark <= 2 ? 2 : mark === 3 ? 1 : 0;
    return (
      <svg viewBox="0 0 22 56" width="22" height="56" role="img" aria-label={`The light is ${["red", "amber", "green"][lit]}`}>
        <rect width="22" height="56" rx="6" fill="currentColor" />
        {["#e64033", "#f5b833", "#4dbf5c"].map((c, i) => (
          <circle key={c} cx="11" cy={11 + i * 17} r="6.5" fill={i === lit ? c : "#4a4742"} />
        ))}
      </svg>
    );
  }
  if (habit === "upDown") {
    return (
      <svg viewBox="0 0 24 24" width="32" height="32" role="img" aria-label={mark > 3 ? "Going down" : "Going up"} style={{ transform: mark > 3 ? "rotate(180deg)" : undefined }}>
        <path d="M12 3 L12 21 M4 11 L12 3 L20 11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return null;
}

function Figure({ value, under }: { value: number; under: string }) {
  return (
    <div className="figure">
      <b>{value}</b>
      <small>{under}</small>
    </div>
  );
}
