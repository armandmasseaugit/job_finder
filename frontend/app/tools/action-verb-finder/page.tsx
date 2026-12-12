import type { Metadata } from "next";
import Link from "next/link";
import VerbFinder from "./finder";

const TITLE = "Free action verb finder for your CV";
const DESCRIPTION =
  "Paste your CV and see the weak phrases to replace, with stronger action verbs for each.";

export const metadata: Metadata = {
  title: `${TITLE} — Red Pen`,
  description: DESCRIPTION,
  alternates: { canonical: "/tools/action-verb-finder" },
  openGraph: {
    type: "website",
    siteName: "Red Pen",
    title: TITLE,
    description: DESCRIPTION,
    url: "/tools/action-verb-finder",
  },
};

export default function CvVerbFinderPage() {
  return (
    <>
      <header className="masthead">
        <Link href="/" className="wordmark" aria-label="Red Pen, home">
          Red<span className="wordmark-mark">/</span>Pen
        </Link>
        <span className="masthead-note">Free tool</span>
      </header>
      <main className="page">
        <section className="hero">
          <p className="eyebrow">Action verb finder</p>
          <h1>Is your CV full of weak verbs?</h1>
          <p className="lead">
            Phrases like &ldquo;responsible for&rdquo; hide what you achieved.
            Paste your CV to find them and swap in verbs that show impact.
          </p>
        </section>

        <VerbFinder />

        <aside className="cta">
          <p>
            Verbs are only the start. Get a score out of 100 and the changes
            that matter most.
          </p>
          <Link href="/">Analyze my CV for free</Link>
        </aside>
      </main>
      <footer className="footer">
        <span>Red Pen</span>
        <Link href="/blog">Blog</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <span>Your CV is not stored on our servers.</span>
      </footer>
    </>
  );
}
