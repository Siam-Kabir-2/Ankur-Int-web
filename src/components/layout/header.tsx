"use client";

import Image from "next/image";
import { SiteLink as Link } from "./site-link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, Search, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { filterProjects } from "@/domain/rules";
import { useDemo } from "@/providers/demo-provider";

const navigation = [
  ["Our Work", "/projects"],
  ["Our Impact", "/impact"],
  ["Stories", "/stories"],
  ["Events", "/events"],
  ["About", "/about"],
  ["Get Involved", "/get-involved"],
];

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/stories" && pathname === "/updates") return true;
  if (
    href === "/get-involved" &&
    ["/volunteer", "/partners", "/contact"].includes(pathname)
  )
    return true;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const { state } = useDemo();
  const results = search
    ? filterProjects(state.projects, query).slice(0, 5)
    : [];

  return (
    <>
      <header
        className="site-header"
        style={{ viewTransitionName: "site-header" }}
      >
        <div className="container nav-inner">
          <Link href="/" className="logo" aria-label="Ankur International home">
            <Image
              src="/images/official-logo.png"
              width={199}
              height={61}
              alt="Ankur International"
              loading="eager"
            />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent(pathname, href) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              onClick={() => setSearch(true)}
              className="icon-button search-trigger"
              aria-label="Search website"
              aria-haspopup="dialog"
            >
              <Search size={19} />
            </button>
            <Link
              href="/donor/dashboard"
              className="icon-button account-link"
              aria-label="Explore donor demo"
              title="Donor demo"
            >
              <UserRound size={19} />
            </Link>
            <Button asChild>
              <Link href="/donate">
                Donate <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <button
              type="button"
              className="icon-button menu-trigger"
              onClick={() => setMenu(true)}
              aria-label="Open navigation"
              aria-haspopup="dialog"
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </header>

      <Modal
        open={menu}
        onOpenChange={setMenu}
        title="Explore Ankur"
        description="Find projects, events, and ways to take part."
        className="site-menu-dialog"
      >
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {[
            ["Home", "/"],
            ...navigation,
            ["Donor demo", "/donor/dashboard"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={isCurrent(pathname, href) ? "page" : undefined}
              onNavigate={() => setMenu(false)}
            >
              {label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </Modal>

      <Modal
        open={search}
        onOpenChange={setSearch}
        title="Search projects"
        description="Search Ankur’s published project archive."
      >
        <label className="field">
          Search projects
          <input
            value={query}
            type="search"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try education, water, or scholarship"
          />
        </label>
        <div className="search-results" aria-live="polite">
          {results.map((project) => (
            <Link
              href={`/projects/${project.slug}`}
              key={project.id}
              onNavigate={() => setSearch(false)}
            >
              <span>{project.title}</span>
              <small>{project.category}</small>
            </Link>
          ))}
          {results.length === 0 && (
            <p>No projects found. Try a broader search.</p>
          )}
        </div>
        <Link
          className="text-link mt-3"
          href={
            query.trim()
              ? `/projects?q=${encodeURIComponent(query.trim())}`
              : "/projects"
          }
          onNavigate={() => setSearch(false)}
        >
          Search the full project archive{" "}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </Modal>
    </>
  );
}
