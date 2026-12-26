"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowsClockwise, ArrowUpRight, Pause, Play } from "@phosphor-icons/react/dist/ssr";
import SuiteHeader from "./SuiteHeader";
import StatusMark from "./StatusMark";
import { FAILED_IDEAS, type FailedIdea } from "@/lib/content";
import styles from "./FailedIdeas.module.css";

const SPEED = 32; // px per second
const REST_AFTER_TOUCH = 3000; // ms the row waits after someone scrolls it
const REST_AT_END = 1500; // ms before it turns round

/* The row is a normal sideways scroller, so swiping, trackpads and the
   keyboard all work. The glide only nudges scrollLeft: to the last card, a
   short rest, then back. Each idea is on the page once. */
export default function FailedIdeas() {
  const rowRef = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(true);
  const [flipped, setFlipped] = useState<string | null>(null);
  const directionRef = useRef(1);
  const hold = flipped !== null;

  useEffect(() => {
    const row = rowRef.current;
    if (!row || !playing || hold) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let last = 0;
    let pos = row.scrollLeft;
    let restUntil = 0;
    let visible = false;
    let inside = false;

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      // Someone else moved the row (a swipe, a wheel, a focus jump): follow
      // it, and let them read before gliding on.
      if (Math.abs(row.scrollLeft - pos) > 2) {
        pos = row.scrollLeft;
        restUntil = now + REST_AFTER_TOUCH;
      }
      const end = row.scrollWidth - row.clientWidth;
      if (!inside && now > restUntil && !row.contains(document.activeElement)) {
        pos = Math.min(Math.max(pos + directionRef.current * SPEED * dt, 0), end);
        row.scrollLeft = pos;
        const turn = pos >= end ? -1 : pos <= 0 ? 1 : directionRef.current;
        if (turn !== directionRef.current) {
          directionRef.current = turn;
          restUntil = now + REST_AT_END;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      const run = visible && !still.matches;
      if (run && !frame) {
        last = 0;
        pos = row.scrollLeft;
        frame = requestAnimationFrame(tick);
      } else if (!run && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== "touch") inside = true;
    };
    const leave = () => {
      inside = false;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    io.observe(row);
    row.addEventListener("pointerenter", enter);
    row.addEventListener("pointermove", enter);
    row.addEventListener("pointerleave", leave);
    still.addEventListener("change", sync);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      row.removeEventListener("pointerenter", enter);
      row.removeEventListener("pointermove", enter);
      row.removeEventListener("pointerleave", leave);
      still.removeEventListener("change", sync);
    };
  }, [playing, hold]);

  const card = (idea: FailedIdea) => {
    return (
      <li
        key={idea.id}
        id={idea.id}
        className={styles.card}
        tabIndex={0}
        data-flipped={flipped === idea.id || undefined}
        onPointerUp={(e) => {
          // Hover does the flipping for a mouse; a tap does it on touch.
          if (e.pointerType !== "touch" || (e.target as HTMLElement).closest("a")) return;
          setFlipped((current) => (current === idea.id ? null : idea.id));
        }}
      >
        <div className={styles.inner}>
          <div className={`${styles.face} ${styles.front}`}>
            <p className={styles.top}>
              <StatusMark status="failed" />
              <span className="tabular">{idea.dates}</span>
            </p>
            <h3 className={styles.name}>{idea.name}</h3>
            <p className={styles.bet}>{idea.bet}</p>
            <p className={styles.hint} aria-hidden="true">
              <ArrowsClockwise size={14} weight="bold" />
              What happened
            </p>
          </div>
          <div className={`${styles.face} ${styles.back}`}>
            <h4>What happened</h4>
            <p>{idea.outcome}</p>
            <h4>What I learned</h4>
            <p className={`voice ${styles.lesson}`}>{idea.lesson}</p>
            {idea.href && (
              <a
                href={idea.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${idea.name} source`}
              >
                Source
                <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </li>
    );
  };

  return (
    <section id="failed" className={styles.section} aria-labelledby="failed-title">
      <div className="container">
        <SuiteHeader id="failed" title="Failed ideas" note={`${FAILED_IDEAS.length} ideas, built and shelved`} />
        <div className={styles.lead}>
          <p className={styles.intro}>
            I thought each of these could work in the real world. None of them did, and each one changed how I
            pick the next.
          </p>
          <button type="button" className={styles.control} onClick={() => setPlaying((p) => !p)}>
            {playing ? (
              <Pause size={14} weight="fill" aria-hidden="true" />
            ) : (
              <Play size={14} weight="fill" aria-hidden="true" />
            )}
            {playing ? "Pause" : "Play"}
            <span className="sr-only"> the moving cards</span>
          </button>
        </div>
      </div>

      <ul className={styles.row} ref={rowRef}>
        {FAILED_IDEAS.map(card)}
      </ul>
    </section>
  );
}
