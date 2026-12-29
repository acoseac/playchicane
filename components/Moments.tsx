"use client";

import { useState } from "react";
import Film from "@/components/Film";
import { moments } from "@/lib/clips";

/** Three races that went their own way, one at a time. Each is recorded in the game. */
export default function Moments() {
  const [at, setAt] = useState(0);
  const moment = moments[at];
  return (
    <div>
      <div className="pills centred" role="group" aria-label="What happens">
        {moments.map((m, i) => (
          <button key={m.clip} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
            {m.name}
          </button>
        ))}
      </div>
      <Film clip={moment.clip} label={moment.label} what="clip" />
      <p className="under-phone" aria-live="polite">
        {moment.line}
      </p>
    </div>
  );
}
