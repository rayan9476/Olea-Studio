export default function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const leafColor = variant === "light" ? "#C9CEB6" : "#3C442B";
  const innerColor = variant === "light" ? "#3C442B" : "#F6F3EC";

  return (
    <a
      href="#home"
      className={`logo ${variant} ${className}`.trim()}
      aria-label="Olea Studio home"
    >
      <svg
        className="logo-mark"
        viewBox="0 0 32 32"
        width="28"
        height="28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <ellipse
          cx="13"
          cy="19"
          rx="6.5"
          ry="8"
          transform="rotate(-15 13 19)"
          fill={leafColor}
        />
        <path
          d="M14 13C16 8 20.5 5.5 26.5 5.5C26.5 11.5 22.5 16 16.5 17C15.2 17.2 14.4 15.2 14 13Z"
          fill={leafColor}
        />
        <path
          d="M15 14C19 11.5 22.5 9.5 25.5 6.5"
          stroke={innerColor}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="11" cy="17" r="1.2" fill={innerColor} opacity="0.8" />
      </svg>
      <span className="logo-text">Olea</span>
    </a>
  );
}
