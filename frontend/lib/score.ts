// Parses the score segment of a share URL: an integer from 0 to 100, or null.
export function parseScore(value: string): number | null {
  if (!/^(0|[1-9]\d?|100)$/.test(value)) return null;
  const score = Number(value);
  return score <= 100 ? score : null;
}

export const SCORE_PARAMS = Array.from({ length: 101 }, (_, i) => ({
  score: String(i),
}));
