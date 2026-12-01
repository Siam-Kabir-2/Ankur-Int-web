"use client";

import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { SiteLink as Link } from "@/components/layout/site-link";
import { useDemo } from "@/providers/demo-provider";
import { formatDate } from "@/domain/rules";
import { projectName } from "@/lib/utils";
import {
  Badge,
  Photo,
  Breadcrumb,
  EmptyState,
} from "@/components/shared/common";
import { Button } from "@/components/ui/button";
import type { ProjectUpdate } from "@/domain/models";

function StoryCard({
  story,
  lead = false,
}: {
  story: ProjectUpdate;
  lead?: boolean;
}) {
  return (
    <article className={lead ? "story-card story-lead" : "story-card"}>
      <Photo
        src={story.image}
        alt=""
        sizes={
          lead
            ? "(max-width: 767px) 100vw, 68vw"
            : "(max-width: 767px) 100vw, 50vw"
        }
        priority={lead}
      />
      <div className="story-card-copy">
        <div className="story-meta">
          <Badge tone={story.demo ? "warm" : "sage"}>
            {story.demo ? "Illustrative update" : story.category}
          </Badge>
          <time dateTime={story.date}>{formatDate(story.date)}</time>
        </div>
        <h3>
          <Link href={`/stories/${story.slug}`}>{story.title}</Link>
        </h3>
        <p>{story.summary}</p>
        <span className="story-card-action" aria-hidden="true">
          Read story <ArrowUpRight size={18} />
        </span>
      </div>
    </article>
  );
}

export function StoryDirectory() {
  const { state } = useDemo();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const published = state.updates
    .filter((record) => record.status === "Published")
    .sort((a, b) => b.date.localeCompare(a.date));
  const term = query.trim().toLowerCase();
  const stories = published.filter(
    (record) =>
      `${record.title} ${record.summary}`.toLowerCase().includes(term) &&
      (type === "All" || record.category === type),
  );
  const featured =
    !term && type === "All" ? stories.find((story) => !story.demo) : undefined;
  const remaining = featured
    ? stories.filter((story) => story.id !== featured.id)
    : stories;

  return (
    <section className="story-library" aria-labelledby="story-library-heading">
      {featured && <StoryCard story={featured} lead />}
      <div className="browse-topline mt-10">
        <h2 id="story-library-heading">Browse the archive</h2>
        <p aria-live="polite">
          {stories.length} {stories.length === 1 ? "story" : "stories"}
        </p>
      </div>
      <div className="browse-controls story-filters">
        <label className="field search-field">
          Search stories &amp; updates
          <span className="search-input">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title or topic"
            />
          </span>
        </label>
        <label className="field">
          Content type
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option value="All">All content types</option>
            {[...new Set(published.map((record) => record.category))].map(
              (option) => (
                <option key={option}>{option}</option>
              ),
            )}
          </select>
        </label>
      </div>
      {remaining.length > 0 && (
        <div className="story-card-grid">
          {remaining.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      )}
      {stories.length === 0 && (
        <EmptyState
          title="No stories match this search"
          description="Try a shorter search or choose a different content type."
        >
          <Button
            variant="outline"
            onClick={() => {
              setQuery("");
              setType("All");
            }}
          >
            Clear filters
          </Button>
        </EmptyState>
      )}
    </section>
  );
}

export function StoryDetail({ slug }: { slug: string }) {
  const { state } = useDemo();
  const story = state.updates.find(
    (record) => record.slug === slug && record.status === "Published",
  );
  if (!story)
    return (
      <div className="container section">
        <EmptyState
          title="Story not available"
          description="This story may be a draft or may have been reset."
        >
          <Button asChild>
            <Link href="/stories">Browse stories</Link>
          </Button>
        </EmptyState>
      </div>
    );
  const project = state.projects.find(
    (record) => record.id === story.projectId,
  );
  return (
    <article className="container public-page story-article">
      <Breadcrumb
        parent={{ label: "Stories", href: "/stories" }}
        current={story.category}
      />
      <header className="story-article-heading">
        <div className="story-meta">
          <Badge tone={story.demo ? "warm" : "sage"}>
            {story.demo
              ? "Demonstration content"
              : "Based on published information"}
          </Badge>
          <time dateTime={story.date}>{formatDate(story.date)}</time>
        </div>
        <h1>{story.title}</h1>
        <p>{story.summary}</p>
      </header>
      <figure className="story-article-photo">
        <Photo
          src={story.image}
          alt="Illustrative stock photograph"
          priority
          sizes="(max-width: 767px) 100vw, min(100vw, 1280px)"
        />
        <figcaption>
          <Link href="/credits">Illustrative photo</Link>
        </figcaption>
      </figure>
      <div className="story-article-body">
        <div className="prose">
          {story.body.split("\n\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <div className="source-note">
            {story.demo ? (
              "This article is illustrative demonstration content."
            ) : (
              <>
                This summary is based on a published program.{" "}
                <a href={story.source} target="_blank" rel="noreferrer">
                  Read the original source
                </a>
                .
              </>
            )}
          </div>
        </div>
        <aside className="panel">
          <h2>Related project</h2>
          <p>{projectName(story.projectId, state.projects)}</p>
          {project && (
            <Link className="text-link" href={`/projects/${project.slug}`}>
              Explore the project <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </aside>
      </div>
    </article>
  );
}
