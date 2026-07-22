import { ImageResponse } from "next/og";

export const alt =
  "Stefan Miladinović · Senior Software Engineer & SaaS Founder";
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
          background: "#0a0a0a",
          color: "#ffffff",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 28,
            color: "#a3a3a3",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#ffffff",
              color: "#0a0a0a",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            SM
          </div>
          smiladinov.com
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            Stefan Miladinović
          </div>
          <div style={{ fontSize: 36, color: "#d4d4d4", lineHeight: 1.3 }}>
            Senior Software Engineer &amp; SaaS Founder
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#737373" }}>
          Coding since 16 · ~$2M to $3M shipped · Leading AI at Digital Bricks
        </div>
      </div>
    ),
    { ...size }
  );
}
