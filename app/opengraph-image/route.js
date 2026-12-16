import { ImageResponse } from "next/og";

export const runtime = "edge";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          backgroundColor: "#0b1120",
          backgroundImage:
            "radial-gradient(circle at 15% 15%, rgba(6,182,212,0.28), transparent 38%), radial-gradient(circle at 90% 85%, rgba(139,92,246,0.3), transparent 40%)",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            marginBottom: "28px",
            color: "#67e8f9",
            fontSize: 24,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#22d3ee",
            }}
          />
          Developer Portfolio
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.1,
          }}
        >
          Arsalan Sher
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "24px",
            color: "#a5b4fc",
            fontSize: 34,
          }}
        >
          Frontend &amp; MERN Stack Developer
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "46px",
            color: "#cbd5e1",
            fontSize: 22,
          }}
        >
          React · Next.js · Node.js · MongoDB
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
