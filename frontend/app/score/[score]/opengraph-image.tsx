import { ImageResponse } from "next/og";
import { parseScore, SCORE_PARAMS } from "@/lib/score";

export const alt = "A CV score from Red Pen";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return SCORE_PARAMS;
}

export default async function ScoreImage({
  params,
}: {
  params: Promise<{ score: string }>;
}) {
  const score = parseScore((await params).score) ?? 0;
  return new ImageResponse(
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
        Red<span style={{ color: "#c8401c" }}>/</span>Pen
      </div>
      <div style={{ display: "flex", fontSize: 56 }}>My CV scored</div>
      <div style={{ display: "flex", fontSize: 200, lineHeight: 1 }}>
        {score}
        <span style={{ fontSize: 80, color: "#c8401c", marginTop: 90 }}>
          /100
        </span>
      </div>
      <div style={{ display: "flex", fontSize: 32, color: "#5b564c" }}>
        Get your free score and advice on redpencv.com
      </div>
    </div>,
    size,
  );
}
