export default function AvailabilityBadge() {
  return (
    <a
      href="#contact"
      className="avail-badge"
      aria-label="Available for projects — start a conversation"
    >
      <svg
        className="avail-ring"
        viewBox="0 0 120 120"
        width="104"
        height="104"
        aria-hidden="true"
      >
        <defs>
          <path
            id="avail-circle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text className="avail-text">
          <textPath href="#avail-circle" startOffset="0%">
            AVAILABLE FOR PROJECTS · OLEA STUDIO ·
          </textPath>
        </text>
      </svg>
      <span className="avail-core" aria-hidden="true">
        <span className="avail-dot" />
      </span>
    </a>
  );
}
