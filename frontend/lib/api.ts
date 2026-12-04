// Trailing slashes are dropped so paths never start with "//".
const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"
).replace(/\/+$/, "");

export type Advice = { title: string; detail: string };

export type Analysis = {
  score: number;
  verdict: string;
  strengths: string[];
  advice: Advice[];
};

export async function analyzeCv(file: File): Promise<Analysis> {
  const body = new FormData();
  body.append("file", file);
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/analyze`, { method: "POST", body });
  } catch {
    throw new Error("Could not reach the server. Please try again.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      typeof data.detail === "string" ? data.detail : "Something went wrong.",
    );
  }
  return data as Analysis;
}
