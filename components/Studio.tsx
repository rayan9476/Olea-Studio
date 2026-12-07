import { Art } from "./Art";

export default function Studio() {
  return (
    <section id="studio" className="studio">
      <span className="ghost-word" aria-hidden="true">
        STUDIO
      </span>
      <div className="wrap two studio-inner">
        <div className="collage rv" data-cursor="View">
          <div className="ph d big">
            <Art slot={6} alt="Studio" />
          </div>
          <div className="ph a small">
            <Art slot={7} alt="Detail" />
          </div>
        </div>
        <div>
          <p className="eyebrow rv">About the studio</p>
          <h2 className="rv">
            Senior partners, working <span className="tone-clay">beside</span> your team
          </h2>
          <p className="rv studio-desc">
            Founders and product leads work directly with our principals from day one. Fewer layers mean sharper judgment, honest critique, and details that hold together.
          </p>
          <div className="stats rv">
            <div>
              <b>10+</b>
              <span>Years of studio practice</span>
            </div>
            <div>
              <b>40</b>
              <span>Brand &amp; digital launches</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
