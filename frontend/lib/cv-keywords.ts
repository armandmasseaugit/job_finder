// Compares the words of a job offer with the words of a CV. Runs in the browser only.

const STOP_WORDS = new Set(
  (
    "a about above after all also an and any are as at be been but by can could do does for from had has have " +
    "how if in into is it its may more most must no not of on or our out over should so some such than that " +
    "the their them then there these they this those through to under up us was we were what when where which " +
    "while who will with within would you your able across being both each etc including strong work working " +
    "role team years year experience join looking candidate company ability new other well"
  ).split(" "),
);

const MIN_LENGTH = 2;
const MAX_KEYWORDS = 25;

export type KeywordMatch = {
  matched: string[];
  missing: string[];
  percent: number;
};

// Strips a plural "s" so "APIs" matches "API" ("ss", e.g. "business", is kept).
function singular(word: string): string {
  return word.length > 3 && word.endsWith("s") && !word.endsWith("ss")
    ? word.slice(0, -1)
    : word;
}

function tokenize(text: string): string[] {
  return (
    text.toLowerCase().match(/[a-z0-9][a-z0-9+#.]*[a-z0-9+#]|[a-z0-9]/g) ?? []
  ).map(singular);
}

// Most frequent meaningful words of the offer, ties broken by first appearance.
export function offerKeywords(offer: string): string[] {
  const counts = new Map<string, number>();
  for (const word of tokenize(offer)) {
    if (word.length < MIN_LENGTH || STOP_WORDS.has(word)) continue;
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_KEYWORDS)
    .map(([word]) => word);
}

export function matchKeywords(cv: string, offer: string): KeywordMatch {
  const cvWords = new Set(tokenize(cv));
  const keywords = offerKeywords(offer);
  const matched = keywords.filter((k) => cvWords.has(k));
  const missing = keywords.filter((k) => !cvWords.has(k));
  const percent = keywords.length
    ? Math.round((matched.length / keywords.length) * 100)
    : 0;
  return { matched, missing, percent };
}
