const DISCIPLINES = [
  "Brand Strategy",
  "Visual Identity",
  "Web Design",
  "Design Systems",
  "Digital Experiences",
  "Art Direction",
  "Editorial Craft",
];

export default function Marquee() {
  return (
    <div className="marquee-strip" aria-label="Studio disciplines">
      <div className="marquee-track">
        <div className="marquee-group">
          {DISCIPLINES.map((item) => (
            <span key={item} className="marquee-item">
              <span>{item}</span>
              <span className="marquee-dot" aria-hidden="true" />
            </span>
          ))}
        </div>
        <div className="marquee-group" aria-hidden="true">
          {DISCIPLINES.map((item) => (
            <span key={`${item}-dup`} className="marquee-item">
              <span>{item}</span>
              <span className="marquee-dot" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
