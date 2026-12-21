"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Animations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero-line]", { y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" });
      gsap.from("[data-hero-art]", { scale: 0.94, opacity: 0, duration: 1, ease: "power3.out", delay: 0.2 });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
        gsap.from(el, { y: 36, opacity: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" } })
      );
      gsap.from("[data-card]", { y: 24, opacity: 0, duration: 0.8, clearProps: "transform,opacity", stagger: 0.15, ease: "power2.out", scrollTrigger: { trigger: ".cards", start: "top 85%" } });
      gsap.from("[data-mile]", { y: 24, opacity: 0, duration: 0.7, clearProps: "transform,opacity", stagger: 0.12, ease: "power2.out", scrollTrigger: { trigger: ".miles", start: "top 85%" } });
      // "rastavljen prikaz": slojevi se razdvajaju pri skrolu
      const layers: Record<string, number> = { "1": -34, "2": 0, "3": 30 };
      document.querySelectorAll<HTMLElement>("[data-explode] [data-layer]").forEach((l) => {
        gsap.fromTo(l, { y: 0 }, { y: layers[l.dataset.layer || "2"], ease: "none",
          scrollTrigger: { trigger: "[data-explode]", start: "top 80%", end: "center 40%", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);
  return null;
}
