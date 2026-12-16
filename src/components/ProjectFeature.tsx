import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { focusOf, type HomeLayout, type Project } from "@/data/projects";

type Props = {
  project: Project;
  index: number;
};

/** One project on the home page, laid out as its `home` field says. */
export default function ProjectFeature({ project, index }: Props) {
  const layout: HomeLayout = project.home ?? {
    type: "pair",
    images: [fileOf(project.images[0]), fileOf(project.images[1] ?? project.images[0])],
  };
  const src = (file: string) => `/projects/${project.slug}/${file}`;
  const number = String(index + 1).padStart(2, "0");
  const href = `/projects/${project.slug}`;

  const viewProject = (
    <span className="nav-link mt-4 inline-block text-[10px] tracking-[0.2em] uppercase md:mt-5 md:text-xs">
      View project
    </span>
  );

  const caption = (
    <div className="px-4 md:px-10">
      <div className="mt-3 flex items-baseline justify-between gap-4 text-[10px] tracking-[0.15em] uppercase md:mt-4 md:text-xs">
        <span>
          <span className="mr-3 text-muted">{number}</span>
          {project.title}
        </span>
        <span className="text-right text-muted">{project.role}</span>
      </div>
      {viewProject}
    </div>
  );

  if (layout.type === "full") {
    return (
      <Reveal>
        <Link href={href} className="group block">
          <Photo src={src(layout.image)} alt={project.title} aspect={layout.aspect ?? "3/2"} sizes="100vw" />
          {caption}
        </Link>
      </Reveal>
    );
  }

  if (layout.type === "pair" || layout.type === "triptych") {
    const aspect = layout.type === "pair" ? (layout.aspect ?? "3/4") : "3/4";
    const cols = layout.images.length;
    return (
      <Reveal>
        <Link href={href} className="group block">
          <div className={`grid gap-1 ${cols === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
            {layout.images.map((f, i) => (
              <Photo
                key={f}
                src={src(f)}
                alt={`${project.title} — photo ${i + 1}`}
                aspect={aspect}
                sizes={`${Math.round(100 / cols)}vw`}
              />
            ))}
          </div>
          {caption}
        </Link>
      </Reveal>
    );
  }

  if (layout.type === "staggered") {
    const [big, small] = layout.images;
    const flip = layout.flip ?? false;
    return (
      <Reveal className="px-4 md:px-10">
        <Link href={href} className="group grid grid-cols-12 items-start gap-x-2 md:gap-x-4">
          <div
            className={`col-span-6 row-start-1 md:col-span-7 ${flip ? "col-start-7 md:col-start-6" : "col-start-1"}`}
          >
            <Photo src={src(big)} alt={`${project.title} — photo 1`} aspect="3/4" sizes="(min-width: 768px) 58vw, 50vw" />
          </div>
          <div
            className={`col-span-6 row-start-1 md:col-span-4 md:mt-[40%] ${
              flip ? "col-start-1" : "col-start-7 md:col-start-9"
            }`}
          >
            <Photo src={src(small)} alt={`${project.title} — photo 2`} aspect="3/4" sizes="(min-width: 768px) 33vw, 50vw" />
            <p className="mt-3 flex flex-col gap-1 text-[10px] tracking-[0.15em] uppercase md:mt-4 md:text-xs">
              <span>
                <span className="mr-3 text-muted">{number}</span>
                {project.title}
              </span>
              <span className="text-muted">{project.role}</span>
            </p>
            {viewProject}
          </div>
        </Link>
      </Reveal>
    );
  }

  // offset
  const right = layout.side === "right";
  return (
    <Reveal className="px-4 md:px-10">
      <Link href={href} className="group grid grid-cols-12 items-end gap-y-6 md:gap-x-4">
        <div className={`col-span-9 md:col-span-5 ${right ? "col-start-4 md:col-start-8" : "col-start-1"}`}>
          <Photo src={src(layout.image)} alt={project.title} aspect="4/5" sizes="(min-width: 768px) 42vw, 75vw" />
        </div>
        <div
          className={`col-span-12 md:col-span-5 md:row-start-1 md:pb-4 ${
            right ? "md:col-start-2" : "md:col-start-7 md:col-span-5"
          }`}
        >
          <p className="text-[10px] tracking-[0.15em] text-muted uppercase md:text-xs">
            {number} — {project.role}
          </p>
          <h2 className="mt-3 font-serif text-4xl leading-none font-light md:mt-5 md:text-7xl">{project.title}</h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted md:mt-6">{project.description}</p>
          <span className="nav-link mt-6 inline-block text-[10px] tracking-[0.2em] uppercase md:mt-8 md:text-xs">
            View project
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

function Photo({ src, alt, aspect, sizes }: { src: string; alt: string; aspect: string; sizes: string }) {
  return (
    <div className="relative overflow-hidden bg-foreground/5" style={{ aspectRatio: aspect }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        style={{ objectPosition: focusOf(src) }}
      />
    </div>
  );
}

const fileOf = (path: string) => path.slice(path.lastIndexOf("/") + 1);
