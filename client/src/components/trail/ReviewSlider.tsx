import { useEffect, useRef, useState } from "react";
import { Stars } from "@/components/trail/Parts";
import type { Review } from "@/lib/trail";

// Rotating reviews: one card in focus with the next one peeking in from the
// right. Every 10 seconds the row slides one card to the left and loops.
// Pauses while hovered or focused, and stays still for reduced-motion users.
const INTERVAL_MS = 10_000;

export function ReviewSlider({ reviews }: { reviews: Review[] }) {
  const n = reviews.length;
  // The list is rendered twice so the row can keep sliding left past the last
  // review, then snap back to the same picture without a visible jump.
  const items = [...reviews, ...reviews];
  const [i, setI] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (paused || reduced || n < 2) return;
    const t = setTimeout(() => {
      setAnimate(true);
      setI((v) => v + 1);
    }, INTERVAL_MS);
    return () => clearTimeout(t);
  }, [i, paused, reduced, n]);

  // After sliding onto the copy of the first review, jump back to the real one.
  const onEnd = () => {
    if (i >= n) {
      setAnimate(false);
      setI(i - n);
    }
  };
  useEffect(() => {
    if (!animate) {
      // Force a reflow so the next move animates again.
      void trackRef.current?.offsetWidth;
      setAnimate(true);
    }
  }, [animate]);

  const active = i % n;
  const go = (k: number) => {
    setAnimate(true);
    setI(k);
  };

  return (
    <div
      className="rslide"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Client reviews"
    >
      <div className="rslide-view">
        <div
          ref={trackRef}
          className="rslide-track"
          style={{ ["--i" as string]: i, transition: animate ? undefined : "none" }}
          onTransitionEnd={(e) => e.target === e.currentTarget && onEnd()}
        >
          {items.map((r, k) => (
            <figure
              key={k}
              className={`rslide-card${k === i ? " on" : ""}`}
              aria-hidden={k !== i}
              aria-roledescription="slide"
              aria-label={`${(k % n) + 1} of ${n}`}
              onClick={() => k !== i && go(k)}
            >
              <Stars />
              <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
              <figcaption>
                {r.name} <span>&middot; {r.meta}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="rslide-dots" role="tablist" aria-label="Choose a review">
        {reviews.map((r, k) => (
          <button
            key={r.name}
            type="button"
            role="tab"
            aria-selected={k === active}
            aria-label={`Review from ${r.name}`}
            className={k === active ? "on" : ""}
            onClick={() => go(k)}
          />
        ))}
      </div>
    </div>
  );
}
