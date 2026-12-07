import { FEATURES } from "@/lib/data";

export default function Features() {
  return (
    <section id="features">
      <div className="wrap">
        <div className="sh">
          <div>
            <p className="eyebrow rv">Why Olea</p>
            <h2 className="rv">
              How we work with the <span className="tone-clay">teams</span> we partner with
            </h2>
          </div>
          <p className="rv sh-lead">
            Practical habits that keep every engagement grounded, transparent, and built to last.
          </p>
        </div>

        <ol className="features-stagger" aria-label="How we work">
          {FEATURES.map((f, i) => (
            <li
              key={f.t}
              className="feature-row rv"
              style={{ ["--d" as string]: `${i * 0.1}s` }}
            >
              <div className="feature-row-head">
                <span className="feature-num">{f.n}</span>
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {f.circle && <circle cx="12" cy="12" r="9" />}
                    <path d={f.p} />
                  </svg>
                </div>
              </div>
              <div className="feature-row-body">
                <h3>{f.t}</h3>
                <p>{f.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
