import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import { SITE_URL, site } from "@/data/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Azul Gogna — Fashion Stylist & Producer in Buenos Aires",
    template: "%s — Azul Gogna",
  },
  description:
    "Azul Gogna is a fashion stylist and fashion producer based in Buenos Aires. Styling and production for editorials, campaigns, red carpet and brand content. Estilista y productora de moda.",
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Azul Gogna",
    url: "./",
  },
};

// Structured data so Google knows who the site is about, what she does and where.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: SITE_URL,
  image: `${SITE_URL}/apple-icon.png`,
  jobTitle: ["Fashion Stylist", "Fashion Producer"],
  description: "Fashion stylist and producer based in Buenos Aires.",
  address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressCountry: "AR" },
  knowsAbout: ["Fashion styling", "Fashion production", "Editorial styling", "Creative direction", "Visual merchandising"],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "UADE" },
    { "@type": "EducationalOrganization", name: "Escuela Argentina de Moda" },
    { "@type": "EducationalOrganization", name: "Vogue College of Fashion" },
  ],
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the splash script sets data-splash-skip on
    // <html> before React hydrates (only this element's attributes are exempt).
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1 pt-16 md:pt-20">{children}</main>
        <Footer />
        <Cursor />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
