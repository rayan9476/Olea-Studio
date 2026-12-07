"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Art } from "./Art";
import type { Article } from "@/data/articles";
import type { ServiceDetail } from "@/data/services";
import type { ProjectDetail } from "@/lib/data";

interface ArticleModalProps {
  article?: Article | null;
  service?: ServiceDetail | null;
  project?: ProjectDetail | null;
  onClose: () => void;
}

type LenisInstance = {
  scroll?: number;
  stop: () => void;
  start: () => void;
  resize?: () => void;
  scrollTo?: (
    target: number | string | HTMLElement,
    opts?: { immediate?: boolean; force?: boolean; offset?: number; duration?: number }
  ) => void;
};

let modalLockCount = 0;
let savedScrollY = 0;
let savedHtmlOverflowY = "";
let savedBodyPosition = "";
let savedBodyTop = "";
let savedBodyLeft = "";
let savedBodyRight = "";
let savedBodyWidth = "";

export default function ArticleModal({ article, service, project, onClose }: ArticleModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingContactScrollRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const [isScrollable, setIsScrollable] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeItem = project || service || article || null;

  const updateScrollMetrics = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const scrollable = maxScroll > 1;
    setIsScrollable(scrollable);
    setIsScrolled(el.scrollTop > 0);
    if (progressRef.current) {
      const progress = scrollable ? Math.min(1, Math.max(0, el.scrollTop / maxScroll)) : 0;
      progressRef.current.style.transform = `scaleX(${progress})`;
    }
  }, []);

  const handleScroll = useCallback(() => {
    updateScrollMetrics();
    setIsScrolling(true);
    if (scrollTimerRef.current) {
      clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 600);
  }, [updateScrollMetrics]);

  useEffect(() => {
    if (!activeItem) {
      setIsScrollable(false);
      setIsScrolling(false);
      setIsScrolled(false);
      return;
    }

    // Lock root scroll without layout shift and pause Lenis
    const lenis = (window as unknown as { __lenis?: LenisInstance }).__lenis;
    if (modalLockCount === 0) {
      savedScrollY = lenis?.scroll ?? window.scrollY;
      savedHtmlOverflowY = document.documentElement.style.overflowY;
      savedBodyPosition = document.body.style.position;
      savedBodyTop = document.body.style.top;
      savedBodyLeft = document.body.style.left;
      savedBodyRight = document.body.style.right;
      savedBodyWidth = document.body.style.width;

      lenis?.stop();

      document.documentElement.style.overflowY = "scroll";
      document.body.style.position = "fixed";
      document.body.style.top = `-${savedScrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
    }
    modalLockCount += 1;

    // Reset scroll position and measure scrollability once mounted
    const rafId = requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = 0;
      }
      updateScrollMetrics();
    });

    const el = scrollRef.current;
    let ro: ResizeObserver | null = null;
    if (el && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => updateScrollMetrics());
      ro.observe(el);
      if (el.lastElementChild) {
        ro.observe(el.lastElementChild);
      }
    }
    window.addEventListener("resize", updateScrollMetrics);

    // Focus close button on open without scrolling background
    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(focusTimer);
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
      ro?.disconnect();
      window.removeEventListener("resize", updateScrollMetrics);
      modalLockCount = Math.max(0, modalLockCount - 1);
      if (modalLockCount === 0) {
        const restoreY = savedScrollY;
        const shouldScrollToContact = pendingContactScrollRef.current;
        pendingContactScrollRef.current = false;

        document.documentElement.style.overflowY = savedHtmlOverflowY;
        document.body.style.position = savedBodyPosition;
        document.body.style.top = savedBodyTop;
        document.body.style.left = savedBodyLeft;
        document.body.style.right = savedBodyRight;
        document.body.style.width = savedBodyWidth;

        const prevScrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = "auto";

        window.scrollTo(0, restoreY);

        if (lenis) {
          lenis.scrollTo?.(restoreY, { immediate: true, force: true });
          lenis.resize?.();
          lenis.start();
        }

        document.documentElement.style.scrollBehavior = prevScrollBehavior;

        requestAnimationFrame(() => {
          if (shouldScrollToContact) {
            const el = document.getElementById("contact");
            if (el) {
              const navOffset = -parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.5;
              if (lenis?.scrollTo) {
                lenis.scrollTo(el, { offset: navOffset, duration: 1.1 });
              } else {
                const top = el.getBoundingClientRect().top + window.scrollY + navOffset;
                window.scrollTo({ top, behavior: "smooth" });
              }
            }
            return;
          }

          if (Math.abs(window.scrollY - restoreY) > 1) {
            const prev = document.documentElement.style.scrollBehavior;
            document.documentElement.style.scrollBehavior = "auto";
            window.scrollTo(0, restoreY);
            lenis?.scrollTo?.(restoreY, { immediate: true, force: true });
            document.documentElement.style.scrollBehavior = prev;
          }
        });
      }
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeItem, updateScrollMetrics]);

  const handleStartProject = () => {
    pendingContactScrollRef.current = true;
    onClose();
  };

  return (
    <AnimatePresence>
      {activeItem && (
        <div
          className="modal-portal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal Container */}
          <div className="modal-container" onClick={onClose}>
            <motion.div
              className="modal-card"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 32, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
            >
              {isScrollable && (
                <div
                  ref={progressRef}
                  className="modal-progress"
                  aria-hidden="true"
                  style={{ transform: "scaleX(0)" }}
                />
              )}

              <div
                ref={scrollRef}
                className={`modal-scroll${isScrolling ? " is-scrolling" : ""}`}
                data-lenis-prevent="true"
                onScroll={handleScroll}
              >
                <div className={`modal-top${isScrolled ? " is-scrolled" : ""}`}>
                  <span className="modal-badge">
                    {project
                      ? project.label
                      : service
                        ? "Service offering · Capabilities"
                        : `${article?.category} · ${article?.date} · ${article?.readTime}`}
                  </span>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    className="modal-close"
                    onClick={onClose}
                    aria-label={
                      project
                        ? "Close project modal"
                        : service
                          ? "Close service modal"
                          : "Close article modal"
                    }
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                <div className="modal-body">
                  <h2 id="article-modal-title" className="modal-title">
                    {activeItem.title}
                  </h2>

                  <div className={`modal-hero-img ph ${activeItem.variant}`}>
                    <Art slot={activeItem.slot} alt={activeItem.title} />
                  </div>

                  <div className="modal-prose">
                    {project ? (
                      <>
                        <p className="modal-p" style={{ fontSize: "1.1rem", lineHeight: 1.6, fontWeight: 500, color: "var(--ink)" }}>
                          {project.intro}
                        </p>

                        <dl className="modal-facts">
                          {project.facts.map((fact) => (
                            <div key={fact.label} className="modal-fact">
                              <dt className="modal-fact-label">{fact.label}</dt>
                              <dd className="modal-fact-value">{fact.value}</dd>
                            </div>
                          ))}
                        </dl>

                        {project.sections.map((section) => (
                          <div key={section.heading} style={{ marginTop: "0.5rem" }}>
                            <h3 style={{ fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--olive)", marginBottom: "0.5rem", fontWeight: 600 }}>
                              {section.heading}
                            </h3>
                            <p className="modal-p">{section.body}</p>
                          </div>
                        ))}
                      </>
                    ) : service ? (
                      <>
                        <p className="modal-p" style={{ fontSize: "1.1rem", lineHeight: 1.6, fontWeight: 500, color: "var(--ink)" }}>
                          {service.intro}
                        </p>

                        <div style={{ marginTop: "0.75rem" }}>
                          <h3 style={{ fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--olive)", marginBottom: "0.75rem", fontWeight: 600 }}>
                            What is included
                          </h3>
                          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                            {service.included.map((point, idx) => (
                              <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", lineHeight: 1.6 }}>
                                <span style={{ color: "var(--olive)", fontWeight: 700, marginTop: "0.0625rem" }}>—</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {service.deliverables && service.deliverables.length > 0 && (
                          <div style={{ marginTop: "0.75rem" }}>
                            <h3 style={{ fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--olive)", marginBottom: "0.75rem", fontWeight: 600 }}>
                              Process & Deliverables
                            </h3>
                            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                              {service.deliverables.map((del, idx) => (
                                <li key={idx} style={{ display: "flex", alignItems: "center", gap: "0.625rem", fontSize: "0.95rem" }}>
                                  <span style={{ color: "var(--olive)", fontWeight: 600 }}>✓</span>
                                  <span>{del}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </>
                    ) : (
                      article?.paragraphs.map((p, idx) => (
                        <p key={idx} className="modal-p">
                          {p}
                        </p>
                      ))
                    )}
                  </div>

                  <div className="modal-footer" style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem" }}>
                    {project ? (
                      <>
                        <button type="button" className="btn" onClick={onClose}>
                          Close
                        </button>
                        <button type="button" className="btn dark" onClick={handleStartProject}>
                          <span>Start a similar project</span>
                          <svg className="ar" width="16" height="16" style={{ width: "1rem", height: "1rem" }} aria-hidden="true"><use href="#ar" /></svg>
                        </button>
                      </>
                    ) : service ? (
                      <>
                        <button type="button" className="btn" onClick={onClose}>
                          Close
                        </button>
                        <button type="button" className="btn dark" onClick={handleStartProject}>
                          <span>Start a project</span>
                          <svg className="ar" width="16" height="16" style={{ width: "1rem", height: "1rem" }} aria-hidden="true"><use href="#ar" /></svg>
                        </button>
                      </>
                    ) : (
                      <button type="button" className="btn dark" onClick={onClose}>
                        Done reading
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
