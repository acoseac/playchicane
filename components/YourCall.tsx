"use client";

import { useRef, useState } from "react";
import { answers, type Answer } from "@/lib/clips";

type Stage = "ready" | "asked" | "playing" | "over";

/**
 * One call from the game, to answer against the clock. The pictures are one
 * race in the game, played both ways from the same lap. The clock is the one
 * in the recording: when it runs out the car comes in, because the stop was in
 * the plan. The game says so on the button: "If you wait".
 */
export default function YourCall() {
  const ask = useRef<HTMLVideoElement>(null);
  const clips = { box: useRef<HTMLVideoElement>(null), stay: useRef<HTMLVideoElement>(null) };
  const foot = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage>("ready");
  const [answer, setAnswer] = useState<Answer>("box");
  const [isLate, setLate] = useState(false);

  function start() {
    setStage("asked");
    setLate(false);
    // Fetched now, so that the answer follows the finger.
    for (const { current: clip } of Object.values(clips)) {
      if (!clip) continue;
      clip.preload = "auto";
      clip.load();
    }
    // On a phone the question and the buttons are the lower half of the picture.
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    foot.current?.scrollIntoView({ block: "nearest", behavior: smooth ? "smooth" : "auto" });
    if (ask.current) {
      ask.current.currentTime = 0;
      ask.current.play().catch(() => {});
    }
  }

  function say(what: Answer, late = false) {
    setAnswer(what);
    setLate(late);
    setStage("playing");
    ask.current?.pause();
    const clip = clips[what].current;
    if (!clip) return;
    clip.currentTime = 0;
    clip.play().catch(() => setStage("over"));
  }

  const ending = answers[answer];
  const isTold = stage === "playing" || stage === "over";
  const film = { width: 640, height: 1390, muted: true, playsInline: true, "aria-hidden": true } as const;

  return (
    <div className="call">
      <div className="phone film">
        <video ref={ask} {...film} src="/film/call-ask.mp4" poster="/film/call-ask.webp" preload="none" onEnded={() => say("box", true)} />
        {(["box", "stay"] as const).map((a) => (
          <video
            key={a}
            ref={clips[a]}
            {...film}
            className="over"
            data-shown={isTold && a === answer}
            src={`/film/call-${a}.mp4`}
            preload="none"
            onEnded={() => setStage("over")}
          />
        ))}
        {stage === "ready" && (
          <button type="button" className="call-start" onClick={start}>
            <span className="btn">Take the call</span>
          </button>
        )}
        {stage === "asked" && (
          <>
            <button type="button" className="call-tap box" aria-hidden tabIndex={-1} onClick={() => say("box")} />
            <button type="button" className="call-tap stay" aria-hidden tabIndex={-1} onClick={() => say("stay")} />
          </>
        )}
        {stage === "over" && (
          <div className="call-end" ref={focus} tabIndex={-1}>
            <h3>{ending.title}</h3>
            <p>{ending.end}</p>
            <button type="button" className="btn" onClick={() => say(answer === "box" ? "stay" : "box")}>
              {ending.instead}
            </button>
          </div>
        )}
      </div>
      <div className="call-foot" ref={foot}>
        {stage === "ready" && <p>Ten seconds. Two answers.</p>}
        {stage === "asked" && (
          <div className="call-answers" role="group" aria-label="Your engineer says: five laps left on this set, box this lap. You have ten seconds.">
            <button type="button" className="btn" ref={focus} onClick={() => say("box")}>
              Box this lap
            </button>
            <button type="button" className="btn quiet" onClick={() => say("stay")}>
              Stay out
            </button>
          </div>
        )}
        {isTold && (
          <div key={answer} ref={stage === "playing" ? focus : undefined} tabIndex={-1}>
            <p>
              <b>{isLate ? "Too slow. The car comes in anyway: that was the plan." : ending.said}</b>
            </p>
            <p>{ending.now}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/** What was pressed is gone, so the next thing takes the focus with it: a keyboard or a screen reader carries on from there. A reader who has moved on is left alone. */
function focus(element: HTMLElement | null) {
  const at = document.activeElement;
  if (element && (!at || at === document.body || element.closest(".call")?.contains(at))) element.focus({ preventScroll: true });
}
