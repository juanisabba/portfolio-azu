/**
 * Project data.
 *
 * Photos live in `public/projects/<slug>/NN.jpg` (01 is the cover).
 * Unprocessed originals in `src/assets/<slug>/`.
 * To add photos: export JPG (~2400px long edge) into the project folder
 * and append them to the `images` array.
 */

export type Project = {
  slug: string;
  title: string;
  role: string;
  client?: string;
  description: string;
  images: string[];
  /**
   * Where the important subject (face, bag, display) sits in each photo, keyed by
   * file name, as "x% y%". Photos not listed are centered.
   */
  focus?: Record<string, string>;
  /** Credits shown on the project page, as [role, name] pairs. */
  credits?: [string, string][];
  /** How the project is laid out on the home page. Defaults to the first two photos side by side. */
  home?: HomeLayout;
};

/**
 * Home page layouts. Photos are file names inside `public/projects/<slug>/`;
 * aspect ratios are CSS values ("3/2") and crop the photo around its focus.
 * - full: one photo edge to edge.
 * - pair: two photos side by side.
 * - triptych: three photos side by side.
 * - staggered: a big photo and a small one set lower, on the other side (flip swaps sides).
 * - offset: one photo off to a side, the title and description beside it.
 */
export type HomeLayout =
  | { type: "full"; image: string; aspect?: string }
  | { type: "pair"; images: [string, string]; aspect?: string }
  | { type: "triptych"; images: [string, string, string] }
  | { type: "staggered"; images: [string, string]; flip?: boolean }
  | { type: "offset"; image: string; side: "left" | "right" };

const photos = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/projects/${slug}/${String(i + 1).padStart(2, "0")}.jpg`);

export const projects: Project[] = [
  {
    slug: "side-quest",
    title: "Side Quest",
    role: "Styling",
    description: "Menswear editorial. Red track jacket, shirt and tie, beret and wide trousers.",
    images: photos("side-quest", 3),
    // 01: seated on the stool. 02: lying on the floor, chin on fist.
    // 03: landscape, reclining; he sits on the right third.
    focus: { "01.jpg": "35% 30%", "02.jpg": "58% 40%", "03.jpg": "72% 40%" },
    credits: [
      ["Photographer", "Paula Diaz Marcos"],
      ["Stylist", "Azul Gogna"],
      ["MUAH", "Daniela Puello"],
      ["Model", "Izan Mane"],
      ["Jacket", "Adidas"],
      ["Cap, Button-down Shirt, Tie, Pants, Boots", "Zara"],
      ["Purse", "Fendi"],
      ["Glasses", "Miu Miu"],
    ],
    home: { type: "full", image: "03.jpg", aspect: "3/2" },
  },
  {
    slug: "the-new-west",
    title: "The New West",
    role: "Styling",
    description: "Menswear styling. Studio with industrial backdrop.",
    images: photos("the-new-west", 2),
    // 01: upper body. 02: raised boot + his hands.
    focus: { "01.jpg": "55% 30%", "02.jpg": "42% 55%" },
    credits: [
      ["Photographer", "Diego Martinez"],
      ["Stylist", "Azul Gogna"],
      ["MUAH", "Daniela Puello"],
      ["Model", "Marco Gamo"],
      ["T-shirt", "Nanushka"],
      ["Jean Shorts", "Saint Laurent"],
      ["Boots", "Zara"],
    ],
    home: { type: "staggered", images: ["01.jpg", "02.jpg"] },
  },
  {
    slug: "red-carpet",
    title: "Red Carpet",
    role: "Styling",
    description: "Evening styling. Black halter gown and shaggy cream fur against a plastic backdrop.",
    images: photos("red-carpet", 5),
    // 01: close-up in fur. 02: arms crossed, white wall. 03: profile, bare back.
    // 04: full length, backless gown. 05: fur over the gown.
    focus: { "01.jpg": "45% 30%", "02.jpg": "50% 30%", "03.jpg": "45% 30%", "04.jpg": "50% 30%", "05.jpg": "50% 25%" },
    credits: [
      ["Photographer", "Paula Diaz Marcos"],
      ["Stylist", "Azul Gogna"],
      ["MUAH", "Daniela Puello"],
      ["Model", "Izabel Tevdoradze"],
      ["Dress", "Juan Vidal"],
      ["Jacket", "Zara"],
      ["Jewelry", "Fassino Joyería"],
      ["Heels", "Jimmy Choo"],
    ],
    home: { type: "pair", images: ["01.jpg", "02.jpg"] },
  },
  {
    slug: "too-late-for-lace",
    title: "Too Late for Lace",
    role: "Styling",
    description: "Editorial. Sheer black lace, patent knee boots, fishnets and a leather coat.",
    images: photos("too-late-for-lace", 2),
    // 01: on the chair, legs raised. 02: sitting on the floor, leather coat.
    focus: { "01.jpg": "50% 50%", "02.jpg": "50% 35%" },
    credits: [
      ["Photographer", "Paula Diaz Marcos"],
      ["Stylist", "Azul Gogna"],
      ["MUAH", "Daniela Puello"],
      ["Model", "Neu Zamora"],
      ["Blouse, Trench Coat & Boots", "Zara"],
      ["Tights", "Calzedonia"],
      ["Hair Clips", "Stradivarius"],
    ],
    home: { type: "staggered", images: ["01.jpg", "02.jpg"], flip: true },
  },
  {
    slug: "pinko",
    title: "Pinko",
    role: "E-commerce",
    client: "Pinko",
    description: "Studio e-commerce. Blue croc leather, washed denim and red accents.",
    images: photos("pinko", 6),
    focus: { "01.jpg": "46% 30%", "02.jpg": "50% 25%", "05.jpg": "50% 40%", "06.jpg": "50% 55%" },
    credits: [
      ["Photographer", "Paula Diaz Marcos"],
      ["Stylist", "Azul Gogna"],
      ["MUAH", "Daniela Puello"],
      ["Model", "Allende Ubis"],
      ["Jacket", "Pinko"],
      ["Pants", "Pepe Jeans"],
      ["Heels", "Marni"],
      ["Jewelry", "H&M"],
    ],
    home: { type: "triptych", images: ["01.jpg", "02.jpg", "03.jpg"] },
  },
  {
    slug: "pedro-del-hierro",
    title: "Pedro del Hierro",
    role: "E-commerce",
    client: "Pedro del Hierro",
    description: "Menswear e-commerce production. Studio with industrial backdrop.",
    images: photos("pedro-del-hierro", 4),
    // 03: upper hand gripping the sweater.
    focus: { "01.jpg": "43% 8%", "02.jpg": "47% 26%", "03.jpg": "60% 28%" },
    credits: [
      ["Photographer", "Diego Martinez"],
      ["Stylist", "Azul Gogna"],
      ["MUAH", "Daniela Puello"],
      ["Model", "Marco Gamo"],
      ["Sweater & Pants", "Pedro del Hierro"],
      ["Shoes", "Marni"],
    ],
    home: { type: "offset", image: "02.jpg", side: "right" },
  },
  {
    slug: "aquazzura",
    title: "Bodegón Aquazzura",
    role: "Styling",
    client: "Aquazzura",
    description: "Accessories still life.",
    images: photos("aquazzura", 2),
    focus: { "01.jpg": "56% 42%", "02.jpg": "50% 39%", "home-01.jpg": "50% 45%", "home-02.jpg": "54% 46%" },
    credits: [
      ["Photographer", "Alexander Gross"],
      ["Stylist", "Azul Gogna"],
      ["Purse", "Aquazzura"],
      ["Lamp", "Zara Home"],
    ],
    home: { type: "full", image: "home-01.jpg", aspect: "16/9" },
  },
  {
    slug: "bodegon-dior",
    title: "Bodegón Dior",
    role: "Styling",
    client: "Dior",
    description: "Beauty still life. Solar Bronze nail polish poured over macarons.",
    images: photos("bodegon-dior", 1),
    focus: { "01.jpg": "50% 40%" },
    home: { type: "offset", image: "01.jpg", side: "left" },
  },
  {
    slug: "carolina-herrera",
    title: "Carolina Herrera",
    role: "Visual Merchandising",
    client: "Carolina Herrera",
    description: "In-store display: rails, leather goods and an equestrian window.",
    images: ["02.jpg", "03.jpg", "04.jpg", "05.jpg"].map((f) => `/projects/carolina-herrera/${f}`),
    focus: { "02.jpg": "45% 62%" },
    home: { type: "staggered", images: ["03.jpg", "02.jpg"], flip: true },
  },
  {
    slug: "purificacion-garcia",
    title: "Purificación García",
    role: "Visual Merchandising",
    client: "Purificación García",
    description: "Rail styling and in-store display. Seasonal collections.",
    images: ["01.jpg", "03.jpg", "08.jpg", "11.jpg"].map((f) => `/projects/purificacion-garcia/${f}`),
    focus: { "01.jpg": "53% 50%" },
    home: { type: "pair", images: ["01.jpg", "03.jpg"], aspect: "4/3" },
  },
  {
    slug: "back-in-70s",
    title: "Back in 70s",
    role: "Production & Styling",
    description: "Editorial in a classic Buenos Aires apartment. Natural light, two looks.",
    images: ["01.jpg", "02.jpg", "05.jpg", "06.jpg"].map((f) => `/projects/back-in-70s/${f}`),
    focus: { "01.jpg": "54% 42%", "02.jpg": "56% 39%" },
    home: { type: "pair", images: ["01.jpg", "02.jpg"] },
  },
  {
    slug: "aura-botanica",
    title: "Aura Botánica",
    role: "Production & Styling",
    description: "Romantic editorial among iron and glass. White and flowers.",
    images: ["02.jpg", "03.jpg"].map((f) => `/projects/aura-botanica/${f}`),
    focus: { "02.jpg": "50% 40%" },
    home: { type: "offset", image: "02.jpg", side: "left" },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacent(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return {
    prev: projects[(i - 1 + n) % n],
    next: projects[(i + 1) % n],
  };
}

/** Focal point ("x% y%") of a photo under /projects/<slug>/, or centered. */
export function focusOf(src: string) {
  const [, slug, file] = src.match(/\/projects\/([^/]+)\/([^/]+)$/) ?? [];
  return projects.find((p) => p.slug === slug)?.focus?.[file] ?? "50% 50%";
}
