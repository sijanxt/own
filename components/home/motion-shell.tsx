"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function MotionShell({ children }: { children: React.ReactNode }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell || reduceMotion) return;

    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };
    frame = window.requestAnimationFrame(raf);

    const context = gsap.context(() => {
      gsap.fromTo(".reference-hero-line:not(.hero-portrait-panel)", { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: "power4.out", delay: 0.15 });
      gsap.fromTo(".hero-portrait-panel", { xPercent: -42, yPercent: 70, opacity: 0 }, { xPercent: -50, yPercent: -50, opacity: 1, duration: 1.25, ease: "power3.out", delay: 0.25 });
      gsap.utils.toArray<HTMLElement>(".reveal-block").forEach((item) => {
        gsap.fromTo(item, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: item, start: "top 84%" } });
      });
    }, shell);

    return () => {
      window.cancelAnimationFrame(frame);
      context.revert();
      lenis.destroy();
    };
  }, [reduceMotion]);

  return <div ref={shellRef} className="site-shell">{children}</div>;
}
