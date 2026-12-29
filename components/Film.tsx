"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The game being played, in a phone. Silent. It starts when it comes into view,
 * unless the reader asked for less motion or less data: then it waits for the
 * button, and nothing but the first picture is fetched.
 */
export default function Film({ label }: { label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const wasStopped = useRef(false);
  const [isPlaying, setPlaying] = useState(false);

  useEffect(() => {
    const film = video.current;
    const link = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!film || link?.saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) film.pause();
        else if (!wasStopped.current) film.play().catch(() => {});
      },
      { threshold: 0.4 },
    );
    watch.observe(film);
    return () => watch.disconnect();
  }, []);

  function press() {
    const film = video.current;
    if (!film) return;
    wasStopped.current = !film.paused;
    if (film.paused) film.play().catch(() => {});
    else film.pause();
  }

  return (
    <div className="phone film">
      <video
        ref={video}
        src="/film/chicane.mp4"
        poster="/film/chicane.webp"
        width={640}
        height={1390}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" onClick={press} aria-label={isPlaying ? "Pause the film" : "Play the film"}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
          {isPlaying ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}
        </svg>
      </button>
    </div>
  );
}
