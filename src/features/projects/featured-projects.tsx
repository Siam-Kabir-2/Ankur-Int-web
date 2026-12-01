"use client";
import { useDemo } from "@/providers/demo-provider";
import { ProjectCard } from "./project-card";
import { EmptyState } from "@/components/shared/common";

export function FeaturedProjects() {
  const { state } = useDemo();
  const published = state.projects
    .filter((project) => !project.demo && project.status !== "Archived")
    .slice(0, 3);
  if (!published.length)
    return (
      <EmptyState description="No published projects are available to feature." />
    );
  return (
    <div className="project-grid">
      {published.map((project) => (
        <ProjectCard project={project} key={project.id} />
      ))}
    </div>
  );
}
