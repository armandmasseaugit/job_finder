import { ImageResponse } from "next/og";

export const alt = "CV Analyzer: your CV, read like a recruiter reads it";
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
          padding: 80,
          background: "#f3efe6",
          color: "#1a1814",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>
          CV<span style={{ color: "#c8401c" }}>/</span>Analyzer
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.1 }}>
          Your CV, read the way a recruiter actually reads it.
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#5b564c" }}>
          Free score out of 100, honest verdict, the changes that matter.
        </div>
      </div>
    ),
    size,
  );
}
