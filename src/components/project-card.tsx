import type { Project } from "@/lib/data";
import { ArrowUpRight } from "./icons";

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.repo && (
        <a href={project.repo} target="_blank" rel="noreferrer">
          Repository <ArrowUpRight />
        </a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer">
          Live app <ArrowUpRight />
        </a>
      )}
    </div>
  );
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      <div className="project-card-head">
        <p className="project-category">{project.category}</p>
        <span className="project-year">{project.year}</span>
      </div>
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <ul className="project-details">
        {project.details.map((detail) => <li key={detail}>{detail}</li>)}
      </ul>
      <ul className="tag-list" aria-label={`${project.title} technology stack`}>
        {project.stack.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <ProjectLinks project={project} />
    </article>
  );
}
