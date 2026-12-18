import { authHeaders } from "./auth";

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

export type JobOffer = {
  title: string;
  company: string;
  location: string;
  url: string;
  fit: string;
};

export type Usage = { limit: number; remaining: number; credits: number };

/** The caller's free allowance for today and paid credits, or null if the server is unreachable. */
export async function getUsage(): Promise<Usage | null> {
  try {
    const response = await fetch(`${API_URL}/api/usage`, {
      cache: "no-store",
      headers: await authHeaders(),
    });
    return response.ok ? ((await response.json()) as Usage) : null;
  } catch {
    return null;
  }
}

/** Start a purchase of the credit pack and return the Stripe Checkout URL. */
export async function startCheckout(): Promise<string> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/checkout`, {
      method: "POST",
      headers: await authHeaders(),
    });
  } catch {
    throw new Error("Could not reach the server. Please try again.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok || typeof data.url !== "string") {
    throw new Error(
      typeof data.detail === "string" ? data.detail : "Something went wrong.",
    );
  }
  return data.url;
}

export async function analyzeCv(
  file: File,
  turnstileToken: string,
): Promise<Analysis> {
  const body = new FormData();
  body.append("file", file);
  body.append("turnstile_token", turnstileToken);
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/analyze`, {
      method: "POST",
      body,
      headers: await authHeaders(),
    });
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

export async function findJobs(
  file: File,
  location: string,
  turnstileToken: string,
): Promise<JobOffer[]> {
  const body = new FormData();
  body.append("file", file);
  body.append("turnstile_token", turnstileToken);
  body.append("location", location);
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/jobs`, {
      method: "POST",
      body,
      headers: await authHeaders(),
    });
  } catch {
    throw new Error("Could not reach the server. Please try again.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      typeof data.detail === "string" ? data.detail : "Something went wrong.",
    );
  }
  return (data.offers ?? []) as JobOffer[];
}
