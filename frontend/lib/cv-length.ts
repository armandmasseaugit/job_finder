// CV length rule from the "How long should a CV be?" article: one page under
// ten years of experience, two pages at most above. Runs in the browser only.

// A typical CV page (headings, dates, white space) holds about this many words.
export const WORDS_PER_PAGE = 400;
const MIN_WORDS = 150;

export type LengthCheck = {
  words: number;
  pages: number; // estimated, one decimal
  targetPages: number;
  tone: "good" | "warn" | "bad";
  label: string;
  advice: string;
};

export function checkCvLength(text: string, senior: boolean): LengthCheck {
  const words = text.split(/\s+/).filter(Boolean).length;
  const pages = Math.round((words / WORDS_PER_PAGE) * 10) / 10;
  const targetPages = senior ? 2 : 1;
  const base = { words, pages, targetPages };

  if (words < MIN_WORDS) {
    return {
      ...base,
      tone: "warn",
      label: "Very short",
      advice:
        "This looks thin for a CV. Add your key results with numbers, the tools you use and one line on each role.",
    };
  }
  if (pages <= targetPages) {
    return {
      ...base,
      tone: "good",
      label: "Right length",
      advice: `It fits on ${targetPages === 1 ? "one page" : "two pages"}. Now make sure every line earns its place.`,
    };
  }
  const extra = words - targetPages * WORDS_PER_PAGE;
  return {
    ...base,
    tone: pages <= targetPages + 0.25 ? "warn" : "bad",
    label: pages <= targetPages + 0.25 ? "Slightly long" : "Too long",
    advice: `Cut about ${extra} words to fit on ${targetPages === 1 ? "one page" : "two pages"}. Shorten older roles to a single line and drop duties that show no result.`,
  };
}
