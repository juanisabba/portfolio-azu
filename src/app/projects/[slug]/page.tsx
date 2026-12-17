import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import Reveal from "@/components/Reveal";
import { getAdjacent, getProject, projects } from "@/data/projects";

// Fully static pages (generateStaticParams). Avoids dev warning on unknown slugs.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: { title: project.title, description: project.description, images: [project.images[0]] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { prev, next } = getAdjacent(slug);

  return (
    <div data-flush-footer className="mx-auto max-w-[1600px] px-4 md:px-10">
      <header className="grid gap-8 pt-12 pb-12 md:grid-cols-12 md:pt-20 md:pb-16">
        <Reveal className="md:col-span-7">
          <h1 className="font-serif text-5xl leading-none font-light md:text-8xl">{project.title}</h1>
        </Reveal>
        <Reveal delay={150} className="self-end md:col-span-5">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-xs tracking-[0.15em] uppercase">
            <p>{project.role}</p>
            {project.client && <p>{project.client}</p>}
            <p className="col-span-2 mt-2 text-sm leading-relaxed tracking-normal normal-case">{project.description}</p>
          </div>
        </Reveal>
      </header>

      <Gallery images={project.images} title={project.title} />

      {project.credits && (
        // Lined up with the description column above the photos.
        <Reveal className="mt-16 md:mt-20 md:grid md:grid-cols-12 md:gap-8">
          <dl className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-6 gap-y-2 text-xs tracking-[0.15em] uppercase md:col-span-5 md:col-start-8">
            {project.credits.map(([role, name]) => (
              <div key={role} className="contents">
                <dt className="text-[10px] leading-5 opacity-60">{role}</dt>
                <dd className="text-sm leading-5 tracking-normal normal-case">{name}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      <nav className="mt-20 flex justify-between border-t border-foreground/10 py-8 text-xs tracking-[0.2em] uppercase">
        <Link href={`/projects/${prev.slug}`} className="hover:opacity-50">
          ← {prev.title}
        </Link>
        <Link href={`/projects/${next.slug}`} className="text-right hover:opacity-50">
          {next.title} →
        </Link>
      </nav>
    </div>
  );
}
