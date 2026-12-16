import SplashColumns from "@/components/SplashColumns";
import { focusOf } from "@/data/projects";

// Photos shown edge to edge horizontally instead of zoomed in to fill the screen.
const FIT_WIDTH = new Set(["/projects/pinko/06.jpg"]);

// Photos skipped on phones.
const DESKTOP_ONLY = new Set(["/projects/pinko/06.jpg"]);

// Zoom relative to "just covers the screen": above 1 to reframe, below 1 to
// shrink (opens side space filled with a blurred copy; never on phones).
const ZOOM: Record<string, number> = {
  "/projects/pedro-del-hierro/01.jpg": 1.15,
};

// Splash-only focal points, overriding `focus` in data/projects.ts (which the
// project rows also use).
const FOCUS: Record<string, string> = {};

// Fixed play order, mixed by hand so photos from the same project don't sit
// next to each other. Focal points come
// from `focus` in data/projects.ts.
const slides = [
  "/projects/aura-botanica/02.jpg",
  "/projects/pedro-del-hierro/03.jpg",
  "/projects/aquazzura/home-01.jpg",
  "/projects/red-carpet/01.jpg",
  "/projects/the-new-west/01.jpg",
  "/projects/carolina-herrera/01.jpg",
  "/projects/too-late-for-lace/01.jpg",
  "/projects/pinko/06.jpg",
  "/projects/the-new-west/02.jpg",
  "/projects/side-quest/01.jpg",
  "/projects/pinko/05.jpg",
].map((src) => ({
  src,
  focus: FOCUS[src] ?? focusOf(src),
  zoom: ZOOM[src],
  fit: FIT_WIDTH.has(src) ? ("width" as const) : undefined,
  desktopOnly: DESKTOP_ONLY.has(src),
}));

/**
 * Full-screen intro over the home page. Always in the static HTML so it covers
 * the page from the first paint; hidden pre-paint while the "entered" cookie lives.
 */
export default function Splash() {
  // Test: vertical photo columns. To undo, render
  // <HomeSlideshow slides={slides} interval={450} /> again.
  return (
    <SplashColumns
      slides={slides}
      // Where the columns stop: Side Quest bottom right, Carolina Herrera top middle.
      place={[
        { src: "/projects/side-quest/01.jpg", column: 2, row: 5 },
        { src: "/projects/carolina-herrera/01.jpg", column: 1, row: 4 },
      ]}
    />
  );
}
