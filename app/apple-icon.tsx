import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#3C442B",
          borderRadius: "38px",
        }}
      >
        <svg width="144" height="144" viewBox="0 0 32 32" fill="none">
          <ellipse
            cx="13"
            cy="19"
            rx="6.5"
            ry="8"
            transform="rotate(-15 13 19)"
            fill="#C9CEB6"
          />
          <path
            d="M14 13C16 8 20.5 5.5 26.5 5.5C26.5 11.5 22.5 16 16.5 17C15.2 17.2 14.4 15.2 14 13Z"
            fill="#C9CEB6"
          />
          <path
            d="M15 14C19 11.5 22.5 9.5 25.5 6.5"
            stroke="#3C442B"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="11" cy="17" r="1.2" fill="#3C442B" opacity="0.6" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
