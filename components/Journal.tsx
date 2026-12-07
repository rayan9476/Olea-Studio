"use client";

import { useEffect, useRef, useState } from "react";
import { Art, Arrow } from "./Art";
import { ARTICLES_DATA, type Article } from "@/data/articles";
import ArticleModal from "./ArticleModal";

const INITIAL_COUNT = 3;

function scrollToTarget(el: HTMLElement | null) {
  if (!el) return;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = (
    window as unknown as {
      __lenis?: {
        scrollTo: (
          target: number | string | HTMLElement,
          opts?: { offset?: number; duration?: number; immediate?: boolean }
        ) => void;
      };
    }
  ).__lenis;

  if (lenis) {
    const navOffset = -parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.5;
    if (prefersReducedMotion) {
      lenis.scrollTo(el, { offset: navOffset, immediate: true });
    } else {
      lenis.scrollTo(el, { offset: navOffset, duration: 1.1 });
    }
  } else {
    el.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }
}

export default function Journal() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const headingRef = useRef<HTMLDivElement>(null);
  const firstNewCardRef = useRef<HTMLDivElement>(null);
  const prevVisibleCountRef = useRef(INITIAL_COUNT);

  const total = ARTICLES_DATA.length;
  const allShown = visibleCount >= total;
  const visibleArticles = ARTICLES_DATA.slice(0, visibleCount);
  const firstNewIndex = visibleCount > prevVisibleCountRef.current ? prevVisibleCountRef.current : -1;

  useEffect(() => {
    const prevCount = prevVisibleCountRef.current;
    if (visibleCount === prevCount) return;
    prevVisibleCountRef.current = visibleCount;

    const target =
      visibleCount > prevCount
        ? firstNewCardRef.current
        : headingRef.current ?? document.getElementById("journal");

    const rafId = requestAnimationFrame(() => {
      scrollToTarget(target);
    });

    return () => cancelAnimationFrame(rafId);
  }, [visibleCount]);

  const handleToggle = () => {
    if (allShown) {
      setVisibleCount(INITIAL_COUNT);
    } else {
      setVisibleCount((prev) => Math.min(prev + 3, total));
    }
  };

  return (
    <section id="journal">
      <div className="wrap">
        <div className="sh" ref={headingRef}>
          <div>
            <p className="eyebrow rv">Journal</p>
            <h2 className="rv">Notes from the studio on <span className="tone-clay">craft</span>, pace, and clarity</h2>
          </div>
          {total > INITIAL_COUNT && (
            <button
              type="button"
              className="btn rv"
              onClick={handleToggle}
              aria-expanded={visibleCount > INITIAL_COUNT}
              aria-controls="journal-articles"
            >
              {allShown ? "Show fewer" : "View more articles"} <Arrow s={18} />
            </button>
          )}
        </div>
        <div id="journal-articles" className="grid3">
          {visibleArticles.map((a, i) => {
            const isExtra = i >= INITIAL_COUNT;
            return (
              <div
                key={a.id}
                ref={i === firstNewIndex ? firstNewCardRef : undefined}
                className={`card art rv${isExtra ? " in art-enter" : ""}`}
                data-revealed={isExtra ? "true" : undefined}
                style={
                  isExtra
                    ? { animationDelay: `${(i % 3) * 80}ms`, cursor: "pointer" }
                    : { ["--d" as string]: `${(i % 3) * 0.1}s`, cursor: "pointer" }
                }
                onClick={() => setSelectedArticle(a)}
                data-cursor="View"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedArticle(a);
                  }
                }}
                aria-label={`Read article: ${a.title}`}
              >
                <div className={`ph ${a.variant}`}>
                  <Art slot={a.slot} alt={a.title} />
                </div>
                <small>
                  {a.category} · {a.date}
                </small>
                <h3>{a.title}</h3>
                <p className="read-cta">
                  <span className="link-draw">Read article</span>
                  <Arrow s={14} />
                </p>
              </div>
            );
          })}
        </div>
      </div>
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </section>
  );
}
