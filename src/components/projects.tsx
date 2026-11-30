import { projects } from "@/lib/data";
import { ProjectCard } from "./project-card";

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section className="content-section work-section page-shell" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 id="work-title">Projects built around real problems.</h2>
        </div>
        <p className="section-aside">A mix of independent builds, competition projects, and practical experiments.</p>
      </div>
      <ProjectCard project={featured} featured />
      <div className="project-grid">
        {rest.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </section>
  );
}
