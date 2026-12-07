"use client";

import { useState } from "react";
import { Art, Arrow } from "./Art";
import { SERVICES_DETAIL, type ServiceDetail } from "@/data/services";
import ArticleModal from "./ArticleModal";

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

  return (
    <section id="services">
      <div className="wrap">
        <div className="sh">
          <div>
            <p className="eyebrow rv">Our services</p>
            <h2 className="rv">
              Three disciplines, one <span className="tone-clay">quiet</span> point of view
            </h2>
          </div>
          <a className="btn rv" href="#contact">
            Discuss your brief
          </a>
        </div>

        <div className="services-deck">
          {SERVICES_DETAIL.map((s, i) => (
            <div
              key={s.id}
              className="service-panel rv"
              style={{ ["--d" as string]: `${i * 0.1}s` }}
              data-cursor="Next"
            >
              <button
                type="button"
                className="service-panel-trigger"
                onClick={() => setSelectedService(s)}
                aria-label={`Open ${s.title}`}
                aria-haspopup="dialog"
              >
                <div className={`ph ${s.variant} service-panel-media`}>
                  <Art slot={s.slot} alt={s.title} />
                  <div className="service-panel-scrim" aria-hidden="true" />
                </div>

                <div className="service-panel-content">
                  <div className="service-panel-head">
                    <span className="service-panel-index">0{i + 1}</span>
                    <h3>
                      {s.title} <Arrow />
                    </h3>
                  </div>

                  <div className="service-panel-body">
                    <p>{s.tagline}</p>
                    <span className="service-panel-cta link-draw">
                      Explore service <Arrow s={15} />
                    </span>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      <ArticleModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
}
