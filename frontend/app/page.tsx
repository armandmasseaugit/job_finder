import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import Analyzer from "./analyzer";
import SignIn from "./sign-in";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Red Pen",
  url: SITE_URL,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Upload your CV and get a score out of 100, an honest verdict and the changes that matter most.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const STEPS = [
  {
    title: "Upload",
    text: "PDF, DOCX or plain text, up to 5 MB. No account needed.",
  },
  {
    title: "Read",
    text: "Your CV is read end to end: structure, clarity, impact and the signals recruiters scan for.",
  },
  {
    title: "Fix",
    text: "You get a score, a straight verdict and the few changes that will move it the most.",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <header className="masthead">
        <Link href="/" className="wordmark" aria-label="Red Pen, home">
          Red<span className="wordmark-mark">/</span>Pen
        </Link>
        <span className="masthead-note">Free · no account needed</span>
        <SignIn />
      </header>

      <main className="page">
        <section className="hero">
          <p className="eyebrow">CV review</p>
          <h1>
            Your CV, read the way a recruiter <em>actually</em> reads it.
          </h1>
          <p className="lead">
            Upload it. In under a minute you get a score out of 100, an honest
            verdict and the changes that matter most.
          </p>
        </section>

        <Analyzer />

        <section className="steps" aria-labelledby="how">
          <h2 id="how" className="section-title">
            How it works
          </h2>
          <ol>
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <span className="step-number">0{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="footer">
        <span>Red Pen</span>
        <Link href="/blog">Blog</Link>
        <Link href="/tools/cv-length-checker">CV length checker</Link>
        <Link href="/tools/cv-keyword-checker">CV keyword checker</Link>
        <Link href="/tools/action-verb-finder">Action verb finder</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <span>Your CV is not stored on our servers.</span>
      </footer>
    </>
  );
}
