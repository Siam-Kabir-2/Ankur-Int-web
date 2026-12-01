import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "./common";
import { SiteLink } from "@/components/layout/site-link";
import { cn } from "@/lib/utils";

export function SectionMasthead({
  title,
  summary,
  label,
  image,
  children,
  className,
}: {
  title: string;
  summary: string;
  label?: string;
  image?: { src: string; alt: string };
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "section-masthead",
        image && "section-masthead-photo",
        className,
      )}
    >
      <div className="section-masthead-copy">
        {label && <p className="section-label">{label}</p>}
        <h1>{title}</h1>
        <p>{summary}</p>
        {children && <div className="section-masthead-actions">{children}</div>}
      </div>
      {image && (
        <figure className="section-masthead-image">
          <Photo {...image} priority />
          <figcaption>
            <SiteLink href="/credits">
              Illustrative photo <ArrowUpRight size={12} aria-hidden="true" />
            </SiteLink>
          </figcaption>
        </figure>
      )}
    </header>
  );
}
