"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { SiteLink as Link } from "@/components/layout/site-link";
import { ArrowDownRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { HeroMotion } from "@/components/shared/hero-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroImage = { src: string; position?: string };

interface AnimatedMarqueeHeroProps {
  tagline: string;
  title: ReactNode;
  description: string;
  ctaText: string;
  ctaHref: string;
  secondaryAction?: { text: string; href: string };
  images: readonly HeroImage[];
  imageCredit?: ReactNode;
  className?: string;
}

export function AnimatedMarqueeHero({
  tagline,
  title,
  description,
  ctaText,
  ctaHref,
  secondaryAction,
  images,
  imageCredit,
  className,
}: AnimatedMarqueeHeroProps) {
  const titleId = useId();
  const gallery = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = gallery.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Each half fills the viewport, including when a caller supplies fewer than six photos.
  const photos = images.length
    ? Array.from(
        { length: Math.max(6, images.length) },
        (_, index) => images[index % images.length],
      )
    : [];

  return (
    <section
      className={cn("marquee-hero", className)}
      aria-labelledby={titleId}
    >
      <HeroMotion>
        <div className="container marquee-copy">
          <p className="marquee-kicker" data-enter>
            {tagline}
          </p>
          <h1 id={titleId} data-enter>
            {title}
          </h1>
          <p className="marquee-description" data-enter>
            {description}
          </p>
          <div className="marquee-actions" data-enter>
            <Button asChild size="lg">
              <Link href={ctaHref}>
                {ctaText}
                {ctaHref.startsWith("#") ? (
                  <ArrowDownRight aria-hidden="true" />
                ) : (
                  <ArrowUpRight aria-hidden="true" />
                )}
              </Link>
            </Button>
            {secondaryAction && (
              <Link href={secondaryAction.href} className="marquee-secondary">
                {secondaryAction.text}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </HeroMotion>

      {photos.length > 0 && (
        <figure className="marquee-gallery" ref={gallery}>
          <div className="marquee-window" aria-hidden="true">
            <div className="marquee-track" data-running={inView && !paused}>
              {[0, 1].map((group) => (
                <div className="marquee-group" key={group}>
                  {photos.map(({ src, position }, index) => (
                    <div className="marquee-cell" key={`${src}-${index}`}>
                      <div className="marquee-frame">
                        <Image
                          src={src}
                          alt=""
                          fill
                          sizes="(max-width: 910px) 164px, (max-width: 1935px) 18vw, 348px"
                          style={{ objectPosition: position }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <figcaption className="container marquee-caption">
            {imageCredit}
            <button
              type="button"
              className="marquee-toggle icon-button"
              aria-label={paused ? "Play photo marquee" : "Pause photo marquee"}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? (
                <Play size={16} aria-hidden="true" />
              ) : (
                <Pause size={16} aria-hidden="true" />
              )}
            </button>
          </figcaption>
        </figure>
      )}
    </section>
  );
}
