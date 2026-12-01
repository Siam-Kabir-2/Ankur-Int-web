"use client";
import { useEffect, useRef } from "react";
export function HeroMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    void import("gsap").then(({ gsap }) => {
      if (cancelled || media.matches) return;
      const context = gsap.context(() => {
        gsap.from("[data-enter]", { y: 14, opacity: 0.78, duration: 0.64, stagger: 0.08, ease: "power2.out", clearProps: "opacity,transform" });
      }, root);
      cleanup = () => context.revert();
    });
    const stop = () => { if (media.matches) cleanup?.(); };
    media.addEventListener("change", stop);
    return () => { cancelled = true; cleanup?.(); media.removeEventListener("change", stop); };
  }, []);
  return <div ref={root}>{children}</div>;
}
