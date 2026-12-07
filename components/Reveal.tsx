"use client";
import { useEffect } from "react";

/** Adds `.in` to every `.rv` element as it enters the viewport (CSS handles the motion). */
export default function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        e.target.setAttribute("data-revealed", "true");
        io.unobserve(e.target);
      }
    }), { threshold: 0.12 });
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
