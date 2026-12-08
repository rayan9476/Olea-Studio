"use client";
import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { NAV } from "@/lib/data";
import { isPlainLeftClick, scrollToSection } from "@/lib/scroll";
import Logo from "./Logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const isClickScrollingRef = useRef(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const lenis = (
      window as unknown as { __lenis?: { stop: () => void; start: () => void } }
    ).__lenis;
    if (open) lenis?.stop();
    else lenis?.start();
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [open]);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const rs = () => innerWidth >= 1024 && setOpen(false);
    addEventListener("keydown", esc);
    addEventListener("resize", rs);
    return () => {
      removeEventListener("keydown", esc);
      removeEventListener("resize", rs);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (isClickScrollingRef.current) return;
      if (window.scrollY < 60) {
        setActive("");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const navIds = NAV.map(([, href]) => href.replace("#", ""));
    const elements = navIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const io = new IntersectionObserver(
      (entries) => {
        if (isClickScrollingRef.current) return;
        if (window.scrollY < 60) {
          setActive("");
          return;
        }
        const visibleEntries = entries.filter((e) => e.isIntersecting);
        if (visibleEntries.length > 0) {
          visibleEntries.sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio,
          );
          setActive("#" + visibleEntries[0].target.id);
        }
      },
      { rootMargin: "-72px 0px -55% 0px", threshold: [0, 0.2, 0.5, 0.8] },
    );

    elements.forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      io.disconnect();
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!isPlainLeftClick(e)) return;
    e.preventDefault();
    setActive(href);
    const wasOpen = open;
    setOpen(false);
    isClickScrollingRef.current = true;
    setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 850);

    if (wasOpen) {
      document.body.style.overflow = "";
      (
        window as unknown as { __lenis?: { start: () => void } }
      ).__lenis?.start();
      requestAnimationFrame(() => {
        scrollToSection(href);
      });
    } else {
      scrollToSection(href);
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="wrap nav">
        <Logo variant="dark" />
        <nav
          id="links"
          className={`links${open ? " open" : ""}`}
          aria-label="Primary"
          data-lenis-prevent="true"
        >
          <div className="links-inner">
            {NAV.map(([l, h]) => (
              <a
                key={h}
                href={h}
                className={active === h ? "on" : ""}
                onClick={(e) => handleNavClick(e, h)}
              >
                {l}
              </a>
            ))}
            <div className="mobile-cta">
              <a
                className="btn dark"
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
              >
                Start a project
              </a>
            </div>
          </div>
        </nav>
        <a
          className="btn dark navcta"
          href="#contact"
          onClick={(e) => handleNavClick(e, "#contact")}
        >
          Start a project
        </a>
        <button
          className="burger"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </motion.header>
  );
}
