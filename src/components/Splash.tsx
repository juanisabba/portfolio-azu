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
      // Phones (two columns) end the same way: The New West bottom left, Side
      // Quest bottom right; Too Late for Lace moved up to keep the two New West
      // photos apart.
      placeMobile={[
        { src: "/projects/side-quest/01.jpg", column: 1, row: 5 },
        { src: "/projects/the-new-west/01.jpg", column: 0, row: 5 },
        { src: "/projects/too-late-for-lace/01.jpg", column: 0, row: 4 },
        // Red Carpet close-up in fur above Side Quest, where Aura Botánica fell.
        { src: "/projects/red-carpet/01.jpg", column: 1, row: 4 },
        // That swap left Aura Botánica twice; a phones-only photo replaces one.
        {
          src: "/projects/bodegon-dior/01.jpg",
          column: 1,
          row: 1,
          focus: focusOf("/projects/bodegon-dior/01.jpg"),
        },
      ]}
      // Fills the empty space beside Aura Botánica at the start, where the
      // right column begins lower down.
      aboveMobile={[
        {
          src: "/projects/pedro-del-hierro/01.jpg",
          column: 1,
          focus: focusOf("/projects/pedro-del-hierro/01.jpg"),
        },
      ]}
    />
  );
}
