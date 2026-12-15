import type { Metadata } from "next";
import Link from "next/link";

const CONTACT_EMAIL = "armandbali23@gmail.com";

export const metadata: Metadata = {
  title: "Privacy — Red Pen",
  description:
    "What happens to your CV when you use Red Pen: what is processed, who receives it and what is kept.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <header className="masthead">
        <Link href="/" className="wordmark" aria-label="Red Pen, home">
          Red<span className="wordmark-mark">/</span>Pen
        </Link>
        <span className="masthead-note">Privacy</span>
      </header>
      <main className="page article">
        <article>
          <p className="eyebrow">Privacy</p>
          <h1>What happens to your CV</h1>

          <section>
            <h2>Your CV</h2>
            <p>
              Your CV file and its text are processed in memory for the
              duration of your request only. The app does not write them to
              disk or to any database.
            </p>
          </section>

          <section>
            <h2>Who receives it</h2>
            <p>
              The text of your CV is sent to Anthropic, through the Claude API,
              to produce the analysis and the job search. How Anthropic handles
              API data is described in{" "}
              <a
                href="https://www.anthropic.com/legal/privacy"
                rel="noopener"
              >
                Anthropic&apos;s privacy policy
              </a>
              . We do not sell your data and do not use it for advertising.
            </p>
          </section>

          <section>
            <h2>What we keep</h2>
            <ul>
              <li>
                A daily usage counter tied to your IP address, to enforce the
                free daily limit. It is stored in a database so that it
                survives restarts, and it holds only the IP address, the day
                and the number of requests, never your CV.
              </li>
              <li>
                Server error logs, which record the type of the error and not
                the content of your CV.
              </li>
              <li>
                Our hosting providers, Render and Vercel, keep standard request
                logs such as IP addresses.
              </li>
              <li>
                Visit statistics come from Vercel Web Analytics, which sets no
                cookies.
              </li>
            </ul>
          </section>

          <section>
            <h2>Contact</h2>
            <p>
              To ask a question or request the deletion of your data, write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </section>
        </article>
      </main>
      <footer className="footer">
        <span>Red Pen</span>
        <Link href="/blog">Blog</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/">Home</Link>
      </footer>
    </>
  );
}
