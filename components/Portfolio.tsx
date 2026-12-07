"use client";

import { useState } from "react";
import { Art, Arrow } from "./Art";
import { PROJECTS, type ProjectDetail } from "@/lib/data";
import ArticleModal from "./ArticleModal";

function Project({
  p,
  tall,
  d,
  onSelect,
}: {
  p: ProjectDetail;
  tall?: boolean;
  d: number;
  onSelect: (project: ProjectDetail) => void;
}) {
  return (
    <button
      type="button"
      className={`card work-card${tall ? " tall" : ""} rv`}
      style={{ ["--d" as string]: `${d}s` }}
      onClick={() => onSelect(p)}
      aria-label={`Open ${p.title}`}
      aria-haspopup="dialog"
      data-cursor="View"
    >
      <div className={`ph ${p.v}`}>
        <Art slot={p.slot} alt={p.t} />
        <div className="work-scrim" aria-hidden="true" />
        <div className="work-overlay">
          <div className="meta"><span>{p.c}</span><span>{p.y}</span></div>
        </div>
      </div>
      <h3>{p.t} <Arrow /></h3>
      <p>{p.d}</p>
    </button>
  );
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);

  return (
    <section id="work" className="work"><div className="wrap">
      <div className="sh">
        <div>
          <p className="eyebrow rv">Selected work</p>
          <h2 className="rv">Selected work across hospitality, craft, and <span className="tone-clay-light">product</span></h2>
        </div>
        <p className="rv sh-lead">Recent engagements built around lasting identity, editorial pacing, and tactile detail.</p>
      </div>
      <div className="wgrid">
        <Project p={PROJECTS[0]} tall d={0} onSelect={setSelectedProject} />
        <div className="stack">
          <Project p={PROJECTS[1]} d={0.1} onSelect={setSelectedProject} />
          <Project p={PROJECTS[2]} d={0.2} onSelect={setSelectedProject} />
        </div>
      </div>
    </div>
    <ArticleModal
      project={selectedProject}
      onClose={() => setSelectedProject(null)}
    />
    </section>
  );
}
