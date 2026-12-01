"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import { useDemo } from "@/providers/demo-provider";
import { categories, statuses } from "@/domain/models";
import { filterProjects } from "@/domain/rules";
import { ProjectCard } from "./project-card";
import { EmptyState } from "@/components/shared/common";
import { Button } from "@/components/ui/button";

const pageSize = 6;
const causeOptions: readonly string[] = ["All", ...categories];

export function ProjectDirectory() {
  const params = useSearchParams();
  const { state } = useDemo();
  const urlCategory = params.get("category") ?? "All";
  const category = causeOptions.includes(urlCategory) ? urlCategory : "All";
  const urlQuery = params.get("q") ?? "";
  const [search, setSearch] = useState({ fromUrl: urlQuery, value: urlQuery });
  const [status, setStatus] = useState("All");
  const [location, setLocation] = useState("All");
  const [sort, setSort] = useState("Featured");
  const [list, setList] = useState(false);
  const [limit, setLimit] = useState(pageSize);
  if (search.fromUrl !== urlQuery)
    setSearch({ fromUrl: urlQuery, value: urlQuery });
  const query = search.fromUrl === urlQuery ? search.value : urlQuery;
  const advancedCount = Number(status !== "All") + Number(location !== "All");
  const hasFilters =
    query.length > 0 || category !== "All" || advancedCount > 0;

  const results = filterProjects(
    state.projects,
    query,
    category,
    status,
    location,
  );
  if (sort === "A–Z") results.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "Recently reviewed")
    results.sort((a, b) => b.verifiedOn.localeCompare(a.verifiedOn));

  function updateUrl(values: Record<string, string>) {
    const url = new URL(window.location.href);
    for (const [name, value] of Object.entries(values)) {
      if (value) url.searchParams.set(name, value);
      else url.searchParams.delete(name);
    }
    window.history.replaceState(null, "", url);
    setLimit(pageSize);
  }

  function clearFilters() {
    updateUrl({ category: "", q: "" });
    setSearch({ fromUrl: urlQuery, value: "" });
    setStatus("All");
    setLocation("All");
  }

  return (
    <section
      id="browse-projects"
      className="archive-browser"
      aria-labelledby="browse-heading"
    >
      <div className="browse-topline">
        <h2 id="browse-heading">Browse projects</h2>
        <span>Photos are illustrative</span>
      </div>
      <div className="browse-controls">
        <label className="field search-field">
          Search initiatives
          <span className="search-input">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setSearch({ fromUrl: urlQuery, value: event.target.value });
                setLimit(pageSize);
              }}
              placeholder="Search by project, topic, or place"
            />
          </span>
        </label>
        <fieldset className="cause-filters">
          <legend>Area of work</legend>
          <div>
            {causeOptions.map((cause) => (
              <button
                key={cause}
                type="button"
                aria-pressed={category === cause}
                onClick={() =>
                  updateUrl({ category: cause === "All" ? "" : cause })
                }
              >
                {cause === "All" ? "All projects" : cause}
              </button>
            ))}
          </div>
        </fieldset>
        <details className="advanced-filters">
          <summary>
            <SlidersHorizontal size={17} aria-hidden="true" /> More filters
            {advancedCount > 0 && ` (${advancedCount})`}
          </summary>
          <div>
            <label className="field">
              Project status
              <select
                value={status}
                onChange={(event) => {
                  setStatus(event.target.value);
                  setLimit(pageSize);
                }}
              >
                <option value="All">All statuses</option>
                {statuses.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="field">
              Location
              <select
                value={location}
                onChange={(event) => {
                  setLocation(event.target.value);
                  setLimit(pageSize);
                }}
              >
                <option value="All">All locations</option>
                {[
                  ...new Set(state.projects.map((project) => project.location)),
                ].map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>
        </details>
      </div>
      <div className="result-toolbar archive-result-toolbar">
        <div>
          <p aria-live="polite">
            {results.length}{" "}
            {results.length === 1 ? "initiative" : "initiatives"} found
          </p>
          {hasFilters && (
            <button type="button" className="text-link" onClick={clearFilters}>
              <X size={15} aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>
        <div className="result-display">
          <select
            aria-label="Sort projects"
            value={sort}
            onChange={(event) => {
              setSort(event.target.value);
              setLimit(pageSize);
            }}
          >
            <option>Featured</option>
            <option>A–Z</option>
            <option>Recently reviewed</option>
          </select>
          <div className="segmented" aria-label="Project display" role="group">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={!list}
              onClick={() => setList(false)}
            >
              <LayoutGrid size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={list}
              onClick={() => setList(true)}
            >
              <List size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      {results.length ? (
        <div className={`project-grid archive-results ${list ? "list" : ""}`}>
          {results.slice(0, limit).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No initiatives match your search"
          description="Clear the filters or try a shorter search."
        />
      )}
      {results.length > limit && (
        <div className="text-center mt-10">
          <Button
            variant="outline"
            onClick={() => setLimit((shown) => shown + pageSize)}
          >
            Show more initiatives
          </Button>
        </div>
      )}
    </section>
  );
}
