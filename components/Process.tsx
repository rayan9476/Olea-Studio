import { Art } from "./Art";
import { STEPS } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" className="process-section">
      <div className="wrap">
        <div className="process-header">
          <div>
            <p className="eyebrow rv">Our approach</p>
            <h2 className="rv">
              From first question to final handoff, in <span className="tone-clay">three</span> stages
            </h2>
          </div>
          <div className="process-thumb ph a rv" data-cursor="View">
            <Art slot={8} alt="Our approach" />
          </div>
        </div>

        <ol className="timeline" aria-label="Our three stage approach">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className="timeline-step rv"
              style={{ ["--d" as string]: `${i * 0.12}s` }}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-card">
                <span className="n">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
