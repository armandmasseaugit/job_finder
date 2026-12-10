import type { Metadata } from "next";
import Link from "next/link";
import LengthChecker from "./checker";

const TITLE = "Free CV length checker: is your CV too long?";
const DESCRIPTION =
  "Paste your CV and see its word count, its estimated page count and whether it fits the one-page or two-page rule for your experience.";

export const metadata: Metadata = {
  title: `${TITLE} — CV Analyzer`,
  description: DESCRIPTION,
  alternates: { canonical: "/tools/cv-length-checker" },
  openGraph: {
    type: "website",
    siteName: "CV Analyzer",
    title: TITLE,
    description: DESCRIPTION,
    url: "/tools/cv-length-checker",
  },
};

export default function CvLengthCheckerPage() {
  return (
    <>
      <header className="masthead">
        <Link href="/" className="wordmark" aria-label="CV Analyzer, home">
          CV<span className="wordmark-mark">/</span>Analyzer
        </Link>
        <span className="masthead-note">Free tool</span>
      </header>
      <main className="page">
        <section className="hero">
          <p className="eyebrow">CV length checker</p>
          <h1>Is your CV too long?</h1>
          <p className="lead">
            One page under ten years of experience, two pages at most above (
            <Link href="/blog/how-long-should-a-cv-be">why</Link>). Paste your
            CV to see where it stands. Page counts are estimated from the
            number of words.
          </p>
        </section>

        <LengthChecker />

        <aside className="cta">
          <p>
            Length is only the start. Get a score out of 100 and the changes
            that matter most.
          </p>
          <Link href="/">Analyze my CV for free</Link>
        </aside>
      </main>
      <footer className="footer">
        <span>CV Analyzer</span>
        <Link href="/blog">Blog</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <span>Your CV is not stored on our servers.</span>
      </footer>
    </>
  );
}
