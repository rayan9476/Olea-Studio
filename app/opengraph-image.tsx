import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.fullName} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          backgroundColor: "#3C442B",
          color: "#F5F2EB",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <svg width="44" height="44" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="7" fill="#C9CEB6" />
            <ellipse
              cx="13"
              cy="19"
              rx="6.5"
              ry="8"
              transform="rotate(-15 13 19)"
              fill="#3C442B"
            />
            <path
              d="M14 13C16 8 20.5 5.5 26.5 5.5C26.5 11.5 22.5 16 16.5 17C15.2 17.2 14.4 15.2 14 13Z"
              fill="#3C442B"
            />
          </svg>
          <span
            style={{
              fontSize: "28px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#C9CEB6",
            }}
          >
            {SITE.fullName}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "74px",
              lineHeight: 1.08,
              fontWeight: 400,
              maxWidth: "920px",
            }}
          >
            {SITE.tagline}
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#C9CEB6",
              maxWidth: "820px",
              fontFamily: "sans-serif",
            }}
          >
            {SITE.ogDescription}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#C9CEB6",
            fontFamily: "sans-serif",
          }}
        >
          <span>Branding · Web Design · Digital Experiences</span>
          <span>Est. 2016</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
