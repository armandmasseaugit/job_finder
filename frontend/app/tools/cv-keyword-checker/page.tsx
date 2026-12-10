import type { Metadata } from "next";
import Link from "next/link";
import KeywordChecker from "./checker";

const TITLE = "Free CV keyword checker: match your CV to a job offer";
const DESCRIPTION =
  "Paste a job offer and your CV to see which of the offer's key words your CV already uses and which are missing, so it passes the recruiter's first scan.";

export const metadata: Metadata = {
  title: `${TITLE} — Red Pen`,
  description: DESCRIPTION,
  alternates: { canonical: "/tools/cv-keyword-checker" },
  openGraph: {
    type: "website",
    siteName: "Red Pen",
    title: TITLE,
    description: DESCRIPTION,
    url: "/tools/cv-keyword-checker",
  },
};

export default function CvKeywordCheckerPage() {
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
          <p className="eyebrow">CV keyword checker</p>
          <h1>Does your CV speak the offer&apos;s language?</h1>
          <p className="lead">
            Recruiters and ATS filters look for the words of the offer. Paste
            the offer and your CV to see which key words you already use and
            which are missing. Only add the ones that are true for you.
          </p>
        </section>

        <KeywordChecker />

        <aside className="cta">
          <p>
            Keywords are only part of it. Get a score out of 100 and the changes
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
