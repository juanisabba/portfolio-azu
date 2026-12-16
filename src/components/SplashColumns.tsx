"use client";

import { useEffect, useState, type CSSProperties } from "react";
import InlineScript from "@/components/InlineScript";
import {
  SPLASH_COOKIE,
  SPLASH_HIDE_SECONDS,
  SPLASH_SKIP_ATTR,
  SPLASH_SKIP_SCRIPT,
  hasEnteredCookie,
} from "@/data/splash";

type Slide = { src: string; focus: string };

type Props = {
  slides: Slide[];
  /** Photos per column. */
  perColumn?: number;
  /**
   * Hand placements, applied in order after the automatic layout: each moves
   * photo `src` (its copy nearest the bottom right) to `column`/`row` (from 0, top-left), swapping it with the
   * photo there. The last rows are the ones on screen when the columns stop.
   */
  place?: { src: string; column: number; row: number }[];
};

// Per column: start offset, duration and delay, so the three columns travel
// at slightly different speeds and land out of step.
const COLUMNS = [
  { from: "10vh", duration: 3.4, delay: 0 },
  { from: "45vh", duration: 3.8, delay: 0.1 },
  { from: "25vh", duration: 3.6, delay: 0.05 },
];

// Frame heights as a multiple of column width (aspect 4/5 and 8/15), and the
// gap between photos, roughly, for working out which photos sit side by side.
const SHORT = 5 / 4;
const LONG = 15 / 8;
const GAP = 0.1;

const isLong = (i: number, c: number) => (i + c) % 2 === 1;

/** Project folder: "/projects/pinko/05.jpg" -> "pinko". */
const collectionOf = (src: string) => src.split("/")[2] ?? src;

/**
 * Deal photos into columns so no two from the same collection touch: not one
 * above the other, and not side by side in neighbouring columns. Slots are
 * filled from the top of the screen down, each taking the least recently used
 * photo that fits.
 */
function layout(slides: Slide[], perColumn: number, count: number): Slide[][] {
  type Slot = { c: number; i: number; top: number; bottom: number };
  const slots: Slot[] = [];
  for (let c = 0; c < count; c++) {
    let top = 0;
    for (let i = 0; i < perColumn; i++) {
      const bottom = top + (isLong(i, c) ? LONG : SHORT);
      slots.push({ c, i, top, bottom });
      top = bottom + GAP;
    }
  }
  slots.sort((a, b) => a.top - b.top || a.c - b.c);

  const columns: Slide[][] = Array.from({ length: count }, () => []);
  const placed: (Slot & { group: string })[] = [];
  const lastUsed = new Map<string, number>();

  slots.forEach((slot, n) => {
    const taken = new Set(
      placed
        .filter(
          (p) =>
            (p.c === slot.c && p.i === slot.i - 1) ||
            (Math.abs(p.c - slot.c) === 1 && p.top < slot.bottom + GAP && slot.top < p.bottom + GAP),
        )
        .map((p) => p.group),
    );
    const pool = [...slides].sort(
      (a, b) => (lastUsed.get(a.src) ?? -1) - (lastUsed.get(b.src) ?? -1),
    );
    const pick = pool.find((s) => !taken.has(collectionOf(s.src))) ?? pool[0];
    lastUsed.set(pick.src, n);
    columns[slot.c][slot.i] = pick;
    placed.push({ ...slot, group: collectionOf(pick.src) });
  });
  return columns;
}

/**
 * Intro of photo columns that scroll up fast and ease to a stop, then show the
 * name and Enter button over the last row. Three columns on desktop, two on phones.
 */
export default function SplashColumns({ slides, perColumn = 6, place = [] }: Props) {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(true);

  // Lock page scroll behind the intro while it's showing.
  useEffect(() => {
    if (!open || hasEnteredCookie()) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [open]);

  // Start moving once every photo is loaded, so none pops in mid-scroll.
  useEffect(() => {
    if (hasEnteredCookie()) return;
    let loaded = 0;
    slides.forEach(({ src }) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        loaded += 1;
        if (loaded === slides.length) setReady(true);
      };
      img.src = src;
    });
  }, [slides]);

  const enter = () => {
    document.cookie = `${SPLASH_COOKIE}=1; max-age=${SPLASH_HIDE_SECONDS}; path=/; samesite=lax`;
    document.documentElement.setAttribute(SPLASH_SKIP_ATTR, "");
    setOpen(false);
  };

  if (!open) return null;

  const columns = layout(slides, perColumn, COLUMNS.length);
  for (const { src, column, row } of place) {
    // A photo can repeat: take the copy nearest the bottom right.
    const c = columns.findLastIndex((col) => col.some((p) => p.src === src));
    if (c < 0 || !columns[column]?.[row]) continue;
    const r = columns[c].findLastIndex((p) => p.src === src);
    [columns[c][r], columns[column][row]] = [columns[column][row], columns[c][r]];
  }
  const longest = Math.max(...COLUMNS.map((c) => c.duration + c.delay));

  return (
    <>
      <InlineScript html={SPLASH_SKIP_SCRIPT} />
      <section className="splash fixed inset-0 z-50 overflow-hidden bg-background">
        <div className="absolute inset-0 grid grid-cols-2 gap-3 px-3 md:grid-cols-3 md:gap-[2.5vw] md:px-[6vw]">
          {columns.map((photos, c) => (
            <div
              key={c}
              className={`splash-col flex flex-col gap-3 md:gap-[2.5vw] ${c === 2 ? "hidden md:flex" : ""}`}
              style={
                {
                  "--from": COLUMNS[c].from,
                  animationDuration: `${COLUMNS[c].duration}s`,
                  animationDelay: `${COLUMNS[c].delay}s`,
                  animationPlayState: ready ? "running" : "paused",
                  opacity: ready ? 1 : 0,
                } as CSSProperties
              }
            >
              {photos.map((p, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={p.src}
                  alt=""
                  aria-hidden="true"
                  style={{ objectPosition: p.focus }}
                  // Alternate short and tall frames, offset per column.
                  className={`w-full shrink-0 object-cover ${
                    isLong(i, c) ? "aspect-[8/15]" : "aspect-[4/5]"
                  }`}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-black/30" />

        <div
          className="splash-text relative flex h-full flex-col items-center justify-center gap-10 px-4 text-white"
          style={{
            animationDelay: `${longest - 0.6}s`,
            animationPlayState: ready ? "running" : "paused",
          }}
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="font-serif text-4xl tracking-[0.25em] uppercase md:text-6xl">
              Azul Gogna
            </p>
            <p className="text-[10px] tracking-[0.3em] uppercase opacity-90 md:text-xs">
              Fashion stylist &amp; producer
            </p>
          </div>
          <button
            type="button"
            onClick={enter}
            className="border border-white px-10 py-3 text-xs tracking-[0.3em] uppercase transition-colors hover:bg-white hover:text-black"
          >
            Enter
          </button>
        </div>
      </section>
    </>
  );
}
