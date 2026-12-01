import { Suspense } from "react";
import { SectionMasthead } from "@/components/shared/section-masthead";
import { ArrowDown } from "lucide-react";
import { ProjectDirectory } from "@/features/projects/project-directory";
export const metadata = { title: "Our work" };
export default function Projects() {
  return (
    <div className="container public-page">
      <SectionMasthead
        title="Our work in Bangladesh"
        className="projects-masthead"
        summary="Explore Ankur’s published initiatives in education, healthcare, clean water, and flood relief. Each project links to its available sources."
        image={{
          src: "/images/water.jpg",
          alt: "A stream among boulders in an illustrative stock photo",
        }}
      >
        <a className="masthead-action" href="#browse-projects">
          Find a project <ArrowDown size={17} aria-hidden="true" />
        </a>
      </SectionMasthead>
      <Suspense
        fallback={
          <div
            className="skeleton h-72"
            role="status"
            aria-label="Loading projects"
          />
        }
      >
        <ProjectDirectory />
      </Suspense>
    </div>
  );
}
