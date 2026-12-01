"use client";

import { ViewTransition } from "react";
import { ArrowUpRight, FileText, HandHeart, MapPin } from "lucide-react";
import { SiteLink as Link } from "@/components/layout/site-link";
import { useDemo } from "@/providers/demo-provider";
import {
  Badge,
  Breadcrumb,
  DemoNotice,
  EmptyState,
  Photo,
} from "@/components/shared/common";
import { Button } from "@/components/ui/button";
import {
  formatDate,
  fundingPercent,
  money,
  projectTotal,
} from "@/domain/rules";
import { ProjectCard } from "./project-card";

export function ProjectDetail({ slug }: { slug: string }) {
  const { state } = useDemo();
  const project = state.projects.find((record) => record.slug === slug);
  if (!project)
    return (
      <div className="container section">
        <EmptyState
          title="Project not found"
          description="This local demo project may have been reset."
        >
          <Button asChild>
            <Link href="/projects">Explore projects</Link>
          </Button>
        </EmptyState>
      </div>
    );
  const updates = state.updates.filter(
    (record) =>
      record.projectId === project.id && record.status === "Published",
  );
  const related = state.projects
    .filter(
      (record) =>
        record.id !== project.id &&
        record.status !== "Archived" &&
        record.demo === project.demo,
    )
    .slice(0, 3);
  const funded =
    project.demo && project.targetCents > 0
      ? projectTotal(state, project.id)
      : null;
  const percent =
    funded === null ? 0 : fundingPercent(funded, project.targetCents);

  return (
    <div className="container public-page project-page">
      <Breadcrumb
        current={project.category}
        parent={{ label: "Our work", href: "/projects" }}
      />
      <header className="project-detail-top">
        <div>
          <p className="section-label">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="muted">{project.summary}</p>
          <div className="project-detail-meta">
            <span>
              <MapPin size={18} aria-hidden="true" />
              {project.location}
            </span>
            <Badge tone="warm">
              {project.demo ? "Demo project" : project.status}
            </Badge>
          </div>
        </div>
        <figure className="project-detail-image">
          <ViewTransition
            name={`ankur-project-${project.slug}`}
            default="none"
            share="project-image"
          >
            <Photo
              src={project.image}
              alt="Illustrative stock photograph"
              priority
            />
          </ViewTransition>
          <figcaption>
            <Link href="/credits">
              Illustrative photo <ArrowUpRight size={12} aria-hidden="true" />
            </Link>
          </figcaption>
        </figure>
      </header>
      <nav aria-label="On this page" className="section-jumps">
        <a href="#project-overview">Overview</a>
        <a href="#project-milestones">Milestones</a>
        <a href="#project-updates">Updates</a>
        <a href="#project-faq">Questions</a>
      </nav>
      <div className="detail-grid project-body">
        <div className="prose">
          <section id="project-overview">
            <h2>Project overview</h2>
            <p>{project.description}</p>
            <div className="source-note project-source">
              <FileText size={21} aria-hidden="true" />
              <div>
                <strong>
                  {project.demo
                    ? "Local demo record"
                    : "Published project source"}
                </strong>
                <p>
                  {project.demo ? (
                    "Created in this demo workspace."
                  ) : (
                    <>
                      Source reviewed {formatDate(project.verifiedOn)}.{" "}
                      {project.publishedOn &&
                        `Proposal published ${formatDate(project.publishedOn)}.`}
                    </>
                  )}
                </p>
                {project.source && (
                  <a href={project.source} target="_blank" rel="noreferrer">
                    Read the original publication
                  </a>
                )}
              </div>
            </div>
          </section>
          <section id="project-milestones">
            <h2>Milestones and verification</h2>
            <div className="timeline">
              {project.milestones.map((milestone, index) => (
                <div key={`${index}-${milestone}`}>
                  <strong>{milestone}</strong>
                  <p>
                    {project.demo
                      ? "Sample milestone"
                      : index === 0
                        ? "Published source available"
                        : "Information pending confirmation"}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5">{project.coordinator}.</p>
          </section>
          <section id="project-updates">
            <h2>Project updates</h2>
            {updates.length ? (
              updates.map((update) => (
                <article className="project-update" key={update.id}>
                  <Badge tone={update.demo ? "warm" : "sage"}>
                    {update.demo ? "Illustrative update" : update.category}
                  </Badge>
                  <h3>
                    <Link href={`/stories/${update.slug}`}>{update.title}</Link>
                  </h3>
                  <p>{update.summary}</p>
                  <time dateTime={update.date}>{formatDate(update.date)}</time>
                </article>
              ))
            ) : (
              <p>There are no published updates for this initiative yet.</p>
            )}
          </section>
          <section id="project-faq">
            <h2>Common questions</h2>
            <details>
              <summary>Can I make a real donation here?</summary>
              <p>
                Giving is a simulation. The form never asks for payment
                credentials.
              </p>
            </details>
            <details>
              <summary>Is the project currently active?</summary>
              <p>
                {project.demo
                  ? "This project is an illustrative local record."
                  : "The initiative is documented on Ankur’s website. Its current operating status is pending confirmation."}
              </p>
            </details>
            <details>
              <summary>Where are the verified financial totals?</summary>
              <p>
                Current verified totals have not been provided. Dashboard
                figures use sample records.
              </p>
            </details>
          </section>
        </div>
        <aside className="panel sticky-panel project-support">
          <HandHeart size={26} strokeWidth={1.6} aria-hidden="true" />
          <h2>Try giving to this project</h2>
          {funded !== null ? (
            <>
              <p>Illustrative funding</p>
              <div className="summary-row">
                <strong>{money(funded)}</strong>
                <span>of {money(project.targetCents)}</span>
              </div>
              <div
                className="progress-track"
                role="progressbar"
                aria-label="Illustrative project funding"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div style={{ width: `${percent}%` }} />
              </div>
            </>
          ) : (
            <p>Verified funding totals are pending confirmation.</p>
          )}
          <Button asChild className="w-full my-4">
            <Link href={`/donate?project=${project.id}`}>
              Support this initiative <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
          <DemoNotice compact>
            Simulated contribution only. No payment is taken.
          </DemoNotice>
        </aside>
      </div>
      {related.length > 0 && (
        <section className="project-related">
          <h2>More from the project archive</h2>
          <div className="project-grid">
            {related.map((record) => (
              <ProjectCard project={record} key={record.id} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
