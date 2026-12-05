import { ImageResponse } from "next/og";

export const alt = "Nahar Singh Rana — AI/ML & Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(226,232,240,0.16), transparent 70%), linear-gradient(180deg, #23272f 0%, #171a1f 100%)",
          color: "#F4F6F9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 64 64">
            <path
              d="M12 50V14L40 50V14"
              fill="none"
              stroke="#ededee"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="52" cy="47" r="5" fill="#f2c14e" />
          </svg>
          <div style={{ fontSize: 30, color: "#B8C0CC", letterSpacing: 1 }}>
            Portfolio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
            Nahar Singh Rana
          </div>
          <div style={{ fontSize: 36, color: "#DFE3EA" }}>
            Building practical AI systems and full-stack software.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#8F98A8" }}>
          <div style={{ width: 12, height: 12, borderRadius: 6, background: "#F2C14E" }} />
          <div>AI/ML · Computer Vision · Full-Stack · B.Tech CSE, VIT Bhopal</div>
        </div>
      </div>
    ),
    size
  );
}
