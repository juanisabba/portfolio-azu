"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { focusOf, type Project } from "@/data/projects";

// Time each photo stays up in the hover preview.
const FRAME_MS = 650;

/**
 * Table of contents: one large title per project. On a mouse, hovering a title
 * shows a small preview next to the cursor that flips through the project's photos.
 */
export default function ProjectIndex({ projects }: { projects: Project[] }) {
  const [canHover, setCanHover] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  // Last hovered project, kept while the preview fades out.
  const [shown, setShown] = useState<number | null>(null);
  const [frame, setFrame] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Read once on mount: the preview only makes sense with a mouse.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  // Preview trails the cursor, tilting a little with its speed.
  useEffect(() => {
    if (!canHover) return;
    const el = box.current;
    if (!el) return;
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };
    let raf = 0;
    const move = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const tick = () => {
      const dx = target.x - pos.x;
      pos.x += dx * 0.14;
      pos.y += (target.y - pos.y) * 0.14;
      const tilt = Math.max(-8, Math.min(8, dx * 0.04));
      el.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(24px, -50%) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, [canHover]);

  // Flip through the hovered project's photos.
  useEffect(() => {
    if (active === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setFrame((f) => f + 1), FRAME_MS);
    return () => clearInterval(id);
  }, [active]);

  const enter = (i: number) => {
    setActive(i);
    setShown(i);
    setFrame(0);
  };

  const preview = shown === null ? null : projects[shown];

  return (
    <nav aria-label="Projects" className="px-4 pt-24 pb-32 md:px-10 md:pt-40 md:pb-48">
      <p className="mb-6 text-[10px] tracking-[0.2em] text-muted uppercase md:mb-10 md:text-xs">
        Index — {projects.length} projects
      </p>

      <ul
        onMouseLeave={() => setActive(null)}
        // Hovering one title dims the rest.
        className="border-t border-foreground/15 [&:hover>li]:opacity-25 [&>li:hover]:opacity-100"
      >
        {projects.map((p, i) => (
          <li key={p.slug} className="border-b border-foreground/15 transition-opacity duration-300">
            <Link
              href={`/projects/${p.slug}`}
              onMouseEnter={() => enter(i)}
              onFocus={() => enter(i)}
              onBlur={() => setActive(null)}
              className="flex items-baseline gap-3 py-3 md:gap-8 md:py-4"
            >
              <span className="w-6 shrink-0 text-[10px] tracking-[0.15em] text-muted md:w-10 md:text-xs">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1 font-serif text-[clamp(1.75rem,6vw,5.5rem)] leading-none font-light">
                {p.title}
              </span>
              <span className="hidden shrink-0 text-right text-xs tracking-[0.15em] text-muted uppercase md:block">
                {p.role}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {canHover && (
        <div
          ref={box}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-40 w-[min(18vw,280px)]"
        >
          <div
            className={`relative aspect-[3/4] overflow-hidden bg-foreground/5 transition-[opacity,scale] duration-300 ease-out ${
              active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            {preview?.images.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt=""
                fill
                sizes="280px"
                className={`object-cover ${i === frame % preview.images.length ? "opacity-100" : "opacity-0"}`}
                style={{ objectPosition: focusOf(src) }}
              />
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
