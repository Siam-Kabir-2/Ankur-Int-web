import { ViewTransition } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SiteLink } from "@/components/layout/site-link";
import { Badge, Photo } from "@/components/shared/common";
import type { Project } from "@/domain/models";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <ViewTransition
        name={`ankur-project-${project.slug}`}
        default="none"
        share="project-image"
      >
        <Photo
          src={project.image}
          alt=""
          sizes="(max-width: 767px) 100vw, 33vw"
        />
      </ViewTransition>
      <div className="card-meta">
        <span className="category-label">{project.category}</span>
        {project.demo && <Badge tone="warm">Demo project</Badge>}
      </div>
      <h3>
        <SiteLink
          href={`/projects/${project.slug}`}
          transitionTypes={["project-detail"]}
        >
          {project.title}
        </SiteLink>
      </h3>
      <p>{project.summary}</p>
      <div className="card-bottom">
        <span className="location">
          <MapPin size={15} aria-hidden="true" />
          {project.location}
        </span>
        <span className="project-card-arrow" aria-hidden="true">
          <ArrowUpRight size={20} />
        </span>
      </div>
    </article>
  );
}
