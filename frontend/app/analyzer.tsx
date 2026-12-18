"use client";

import { track } from "@vercel/analytics";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  analyzeCv,
  findJobs,
  getUsage,
  startCheckout,
  type Analysis,
  type JobOffer,
  type Usage,
} from "@/lib/api";
import { SITE_URL } from "@/lib/site";
import Turnstile, { HAS_BOT_CHECK } from "./turnstile";

const ACCEPT = ".pdf,.docx,.txt";

function band(score: number): { label: string; tone: string } {
  if (score >= 85) return { label: "Excellent", tone: "good" };
  if (score >= 70) return { label: "Strong", tone: "good" };
  if (score >= 50) return { label: "Promising", tone: "warn" };
  return { label: "Needs work", tone: "bad" };
}

export default function Analyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [usage, setUsage] = useState<Usage | null>(null);
  const [token, setToken] = useState("");
  const [botCheck, setBotCheck] = useState(0);
  const [payment, setPayment] = useState("");
  const [buying, setBuying] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getUsage().then(setUsage);
    // Back from Stripe: the webhook may land a moment after the redirect.
    const payment = new URLSearchParams(window.location.search).get("payment");
    if (payment === "success" || payment === "cancelled") {
      queueMicrotask(() => setPayment(payment));
    }
    if (payment !== "success") return;
    let polls = 0;
    const timer = setInterval(async () => {
      const latest = await getUsage();
      setUsage(latest);
      if ((latest && latest.credits > 0) || ++polls >= 10) clearInterval(timer);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  async function buy() {
    setError("");
    setBuying(true);
    try {
      window.location.assign(await startCheckout());
    } catch (e) {
      setBuying(false);
      setError(
        e instanceof Error && e.message ? e.message : "Something went wrong.",
      );
    }
  }

  function choose(chosen: File | null) {
    setFile(chosen);
    setAnalysis(null);
    setError("");
  }

  function reset() {
    choose(null);
    if (input.current) input.current.value = "";
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!file) return;
    setLoading(true);
    setError("");
    setAnalysis(null);
    track("analysis_started");
    try {
      setAnalysis(await analyzeCv(file, token));
      track("analysis_completed");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
      setBotCheck((n) => n + 1);
      setUsage(await getUsage());
    }
  }

  if (analysis && file) {
    return (
      <Report
        analysis={analysis}
        file={file}
        onReset={reset}
        onSearched={() => getUsage().then(setUsage)}
      />
    );
  }

  const paymentNotice = payment && (
    <p role="status" className="usage">
      {payment === "success"
        ? "Thank you! Your credits will appear in a moment."
        : "Payment cancelled. You have not been charged."}
    </p>
  );

  if (usage?.remaining === 0 && usage.credits === 0 && !loading) {
    return (
      <section className="panel limit" aria-live="polite">
        {paymentNotice}
        <p className="eyebrow">Daily limit reached</p>
        <h2>You have used your {usage.limit} free analyses for today.</h2>
        <p>
          They come back tomorrow at midnight UTC, or buy 10 more analyses for
          €2.99. Sign in first so the credits stay on your account.
        </p>
        <button
          type="button"
          className="button"
          onClick={buy}
          disabled={buying}
        >
          Buy 10 credits
        </button>
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
      </section>
    );
  }

  return (
    <>
      {paymentNotice}
      <form onSubmit={onSubmit} className="panel upload">
        <label
          className="dropzone"
          data-dragging={dragging || undefined}
          data-filled={file ? true : undefined}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            choose(e.dataTransfer.files?.[0] ?? null);
          }}
        >
          <input
            ref={input}
            type="file"
            accept={ACCEPT}
            className="visually-hidden"
            disabled={loading}
            onChange={(e) => choose(e.target.files?.[0] ?? null)}
          />
          {file ? (
            <>
              <span className="file-name">{file.name}</span>
              <span className="dropzone-hint">
                {(file.size / 1024).toFixed(0)} KB · click to choose another
                file
              </span>
            </>
          ) : (
            <>
              <span className="dropzone-title">
                Drop your CV here, or <u>browse</u>
              </span>
              <span className="dropzone-hint">
                PDF, DOCX or TXT · up to 5 MB
              </span>
            </>
          )}
        </label>

        <Turnstile onToken={setToken} resetKey={botCheck} />

        {loading ? (
          <div className="progress" role="status">
            <div className="progress-bar" />
            <p>Reading your CV. This can take up to a minute.</p>
          </div>
        ) : (
          <div className="actions">
            <button
              className="button"
              disabled={!file || (HAS_BOT_CHECK && !token)}
            >
              Analyze my CV
            </button>
            {usage && (
              <span className="usage">
                {usage.remaining} of {usage.limit} free analyses left today
                {usage.credits > 0 && ` · ${usage.credits} credits`}
              </span>
            )}
          </div>
        )}

        <p className="usage">
          Your CV is sent to Claude to be analyzed and is not stored by the app.{" "}
          <Link href="/privacy">Privacy</Link> ·{" "}
          <Link href="/terms">Terms</Link>
        </p>

        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
      </form>
    </>
  );
}

function Report({
  analysis,
  file,
  onReset,
  onSearched,
}: {
  analysis: Analysis;
  file: File;
  onReset: () => void;
  onSearched: () => void;
}) {
  const { label, tone } = band(analysis.score);
  return (
    <article className="report" aria-live="polite">
      <header className="report-head">
        <span>Report · {file.name}</span>
        <button type="button" className="link-button" onClick={onReset}>
          Analyze another CV
        </button>
      </header>

      <section className="panel verdict" data-tone={tone}>
        <div className="score">
          <span className="score-value">{analysis.score}</span>
          <span className="score-max">/100</span>
          <span className="score-band">{label}</span>
        </div>
        <div className="scale" aria-hidden="true">
          <div className="scale-fill" style={{ width: `${analysis.score}%` }} />
        </div>
        <blockquote>{analysis.verdict}</blockquote>
      </section>

      <div className="report-grid">
        <section className="panel">
          <h2 className="section-title">What works</h2>
          <ul className="strengths">
            {analysis.strengths.map((s, i) => (
              <li key={`${i}-${s}`}>{s}</li>
            ))}
          </ul>
        </section>

        <section className="panel">
          <h2 className="section-title">What to change</h2>
          <ol className="advice">
            {analysis.advice.map((a, i) => (
              <li key={`${i}-${a.title}`}>
                <span className="advice-number">{i + 1}</span>
                <div>
                  <h3>{a.title}</h3>
                  <p>{a.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <JobOffers file={file} onSearched={onSearched} />

      <RewriteFakeDoor />

      <ShareWithFriend
        score={Math.min(100, Math.max(0, Math.round(analysis.score)))}
      />
    </article>
  );
}

function JobOffers({
  file,
  onSearched,
}: {
  file: File;
  onSearched: () => void;
}) {
  const [location, setLocation] = useState("");
  const [token, setToken] = useState("");
  const [botCheck, setBotCheck] = useState(0);
  const [offers, setOffers] = useState<JobOffer[] | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setOffers(null);
    try {
      setOffers(await findJobs(file, location.trim(), token));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
      setBotCheck((n) => n + 1);
      onSearched();
    }
  }

  return (
    <section className="panel jobs">
      <h2 className="section-title">Matching job offers</h2>
      <form onSubmit={onSubmit} className="jobs-form">
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location (optional), e.g. Paris or remote"
          maxLength={100}
          aria-label="Location"
          disabled={loading}
        />
        <button
          className="button"
          disabled={loading || (HAS_BOT_CHECK && !token)}
        >
          Find jobs
        </button>
      </form>
      <Turnstile onToken={setToken} resetKey={botCheck} />
      {loading && (
        <p role="status" className="usage">
          Searching the web… this can take up to two minutes.
        </p>
      )}
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {offers?.length === 0 && <p role="status">No matching offer found.</p>}
      {offers && offers.length > 0 && (
        <ol className="offers">
          {offers.map((o, i) => (
            <li key={`${i}-${o.url}`}>
              <a href={o.url} target="_blank" rel="noopener noreferrer">
                {o.title}
              </a>
              <span className="usage">
                {o.company} · {o.location}
              </span>
              <p>{o.fit}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

// Fake door: measures interest in a paid feature that does not exist yet.
function RewriteFakeDoor() {
  const [clicked, setClicked] = useState(false);

  return (
    <section className="panel share">
      <div>
        <h2 className="section-title">Want a full rewrite of your CV?</h2>
        <p>We could rewrite it and tailor it to a specific job. Coming soon.</p>
      </div>
      <button
        type="button"
        className="button"
        disabled={clicked}
        onClick={() => {
          track("rewrite_click");
          setClicked(true);
        }}
      >
        Get a full rewrite
      </button>
      {clicked && (
        <p role="status" className="usage">
          Thanks for your interest! This feature is not ready yet. Your click
          helps us decide whether to build it.
        </p>
      )}
    </section>
  );
}

// Shares only the score number, never the CV or its file name.
function ShareWithFriend({ score }: { score: number }) {
  const [status, setStatus] = useState("");
  const data = {
    title: "My CV score",
    text: `My CV scored ${score}/100 on Red Pen. Check yours for free:`,
    url: `${SITE_URL}/score/${score}`,
  };

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share(data);
      } catch {
        // Closing the share sheet is not an error.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${data.text} ${data.url}`);
      setStatus("Link copied. Paste it in a message to your friend.");
    } catch {
      setStatus(`Copy this link to share it: ${data.url}`);
    }
  }

  return (
    <section className="panel share">
      <div>
        <h2 className="section-title">Know someone looking for a job?</h2>
        <p>
          Share your score with a friend. Only the number is shared, never your
          CV.
        </p>
      </div>
      <button type="button" className="button" onClick={share}>
        Share my score
      </button>
      {status && (
        <p role="status" className="usage">
          {status}
        </p>
      )}
    </section>
  );
}
