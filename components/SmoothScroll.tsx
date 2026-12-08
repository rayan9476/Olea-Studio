"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { isPlainLeftClick, scrollToSection } from "@/lib/scroll";

export default function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!prefersReducedMotion) {
      lenis = new Lenis({ duration: 1.1 });
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      rafId = requestAnimationFrame(function raf(t) {
        lenis?.raf(t);
        rafId = requestAnimationFrame(raf);
      });
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || !isPlainLeftClick(e)) return;
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      const hash = a?.getAttribute("href");
      if (!a || !hash || hash === "#") return;
      const id = hash.slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      scrollToSection(hash);
    };

    document.addEventListener("click", onClick);

    let initialHashRaf = 0;
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== "#") {
      initialHashRaf = requestAnimationFrame(() => {
        scrollToSection(initialHash);
      });
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (initialHashRaf) cancelAnimationFrame(initialHashRaf);
      document.removeEventListener("click", onClick);
      if (lenis) {
        delete (window as unknown as { __lenis?: Lenis }).__lenis;
        lenis.destroy();
      }
    };
  }, []);
  return null;
}
