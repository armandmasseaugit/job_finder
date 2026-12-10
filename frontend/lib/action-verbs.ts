// Weak CV phrases and stronger replacements. Runs in the browser only.

export const WEAK_PHRASES: Record<string, string[]> = {
  "responsible for": ["led", "managed", "owned", "delivered"],
  "worked on": ["built", "developed", "designed", "shipped"],
  "helped with": ["supported", "contributed to", "enabled", "streamlined"],
  "helped": ["supported", "enabled", "accelerated"],
  "assisted": ["supported", "collaborated on", "contributed to"],
  "involved in": ["contributed to", "drove", "coordinated"],
  "participated in": ["contributed to", "led", "organized"],
  "in charge of": ["led", "managed", "oversaw"],
  "tasked with": ["delivered", "executed", "completed"],
  "duties included": ["managed", "delivered", "coordinated"],
  "handled": ["managed", "resolved", "processed"],
  "did": ["completed", "executed", "performed"],
};

export type WeakMatch = { phrase: string; count: number; suggestions: string[] };

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function findWeakPhrases(text: string): WeakMatch[] {
  const matches: WeakMatch[] = [];
  for (const [phrase, suggestions] of Object.entries(WEAK_PHRASES)) {
    const count = (
      text.match(new RegExp(`\\b${escape(phrase)}\\b`, "gi")) ?? []
    ).length;
    if (count > 0) matches.push({ phrase, count, suggestions });
  }
  return matches.sort((a, b) => b.count - a.count);
}
