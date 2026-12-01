"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || media.matches) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>(".public-content [data-reveal]").forEach((element) => {
            if (element.getBoundingClientRect().top < window.innerHeight) return;
            gsap.fromTo(
              element,
              { opacity: 0.82, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.52,
                ease: "power3.out",
                clearProps: "opacity,transform",
                scrollTrigger: { trigger: element, start: "top 88%", once: true },
              },
            );
          });
        });
        cleanup = () => context.revert();
      },
    );

    const stop = () => {
      if (media.matches) cleanup?.();
    };
    media.addEventListener("change", stop);
    return () => {
      cancelled = true;
      cleanup?.();
      media.removeEventListener("change", stop);
    };
  }, [pathname]);

  return null;
}
