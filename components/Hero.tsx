"use client";
import { motion, useReducedMotion } from "motion/react";
import { Art, Arrow } from "./Art";
import { CLIENTS } from "@/lib/data";

export default function Hero() {
  const prefersReduced = useReducedMotion();

  const pill = (i: number) => ({
    initial: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: prefersReduced
      ? { duration: 0 }
      : { duration: 0.85, delay: 0.18 + i * 0.13, ease: [0.2, 0.7, 0.2, 1] as const },
  });

  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div className="hgrid">
          <div className="hero-copy">
            <motion.p className="eyebrow" {...pill(0)}>
              Independent design studio
            </motion.p>
            <motion.h1 {...pill(1)}>
              Quiet design for <span className="tone-clay">bold</span> brands.
            </motion.h1>
            <motion.p className="lead" {...pill(2)}>
              Olea shapes identities, websites and digital experiences with care, craft and a clear point of view.
            </motion.p>
            <motion.div className="ctas" {...pill(3)}>
              <a className="btn dark" href="#contact">
                Start a project <Arrow s={18} />
              </a>
              <a className="btn" href="#work">
                View our work
              </a>
            </motion.div>
          </div>

          <div className="pills-stage">
            <div className="pills" role="img" aria-label="Studio image panels" data-cursor="View">
              {(["a", "b", "c"] as const).map((v, i) => (
                <motion.div key={v} className={`ph ${v}`} {...pill(i + 1)}>
                  <Art slot={i} alt={`Olea studio showcase ${i + 1}`} />
                </motion.div>
              ))}
            </div>
            <motion.div
              className="hero-glass-card"
              aria-label="Studio highlight"
              {...pill(3)}
            >
              <span className="hero-glass-tag">Est. 2016</span>
              <p className="hero-glass-title">Crafted for longevity</p>
              <p className="hero-glass-meta">Branding · Web · Digital</p>
            </motion.div>
          </div>
        </div>

        <div className="clients rv" aria-label="Selected clients">
          {CLIENTS.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
