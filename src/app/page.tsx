import ProjectFeature from "@/components/ProjectFeature";
import Splash from "@/components/Splash";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <h1 className="sr-only">Azul Gogna — Fashion stylist &amp; producer in Buenos Aires</h1>

      <Splash />

      <div className="flex flex-col gap-32 md:gap-56">
        {projects.map((p, i) => (
          <ProjectFeature key={p.slug} project={p} index={i} />
        ))}
      </div>
    </>
  );
}
