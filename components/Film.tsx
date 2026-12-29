"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * The game being played, in a phone. Silent. It starts when it comes into view,
 * unless the reader asked for less motion or less data: then it waits for the
 * button, and nothing but the first picture is fetched.
 */
export default function Film({ clip = "chicane", label, what = "film" }: { clip?: string; label: string; what?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const wasStopped = useRef(false);
  const shown = useRef(clip);
  const [isPlaying, setPlaying] = useState(false);
  const words = useId();

  useEffect(() => {
    const film = video.current;
    if (!film) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) film.pause();
        else if (!waits() && !wasStopped.current) film.play().catch(() => {});
      },
      { threshold: 0.2 },
    );
    watch.observe(film);
    return () => watch.disconnect();
  }, []);

  // Another clip was chosen. It starts here, in the same press: a phone that is saving power refuses it any later.
  useEffect(() => {
    if (shown.current === clip) return;
    shown.current = clip;
    if (!waits() && !wasStopped.current) video.current?.play().catch(() => {});
  }, [clip]);

  function press() {
    const film = video.current;
    if (!film) return;
    wasStopped.current = !film.paused;
    if (film.paused) film.play().catch(() => {});
    else film.pause();
  }

  return (
    <div>
      <div className="phone film">
        <video
          ref={video}
          src={`/film/${clip}.mp4`}
          poster={`/film/${clip}.webp`}
          width={640}
          height={1390}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEmptied={() => setPlaying(false)}
        />
      </div>
      <p className="unseen" id={words}>
        {label}
      </p>
      <button type="button" className="film-button" onClick={press} aria-describedby={words}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
          {isPlaying ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}
        </svg>
        {isPlaying ? `Pause the ${what}` : `Play the ${what}`}
      </button>
    </div>
  );
}

function waits() {
  const link = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !!link?.saveData || matchMedia("(prefers-reduced-motion: reduce)").matches;
}
