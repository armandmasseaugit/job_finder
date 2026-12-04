"use client";

import { useEffect, useRef, useState } from "react";
import { analyzeCv, getUsage, type Analysis, type Usage } from "@/lib/api";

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
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getUsage().then(setUsage);
  }, []);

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
    try {
      setAnalysis(await analyzeCv(file));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
      setUsage(await getUsage());
    }
  }

  if (analysis) {
    return <Report analysis={analysis} filename={file?.name} onReset={reset} />;
  }

  if (usage?.remaining === 0 && !loading) {
    return (
      <section className="panel limit" aria-live="polite">
        <p className="eyebrow">Daily limit reached</p>
        <h2>You have used your {usage.limit} free analyses for today.</h2>
        <p>
          They come back tomorrow at midnight UTC. Credit packs for more reviews
          and advanced advice are on their way.
        </p>
      </section>
    );
  }

  return (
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
              {(file.size / 1024).toFixed(0)} KB · click to choose another file
            </span>
          </>
        ) : (
          <>
            <span className="dropzone-title">
              Drop your CV here, or <u>browse</u>
            </span>
            <span className="dropzone-hint">PDF, DOCX or TXT · up to 5 MB</span>
          </>
        )}
      </label>

      {loading ? (
        <div className="progress" role="status">
          <div className="progress-bar" />
          <p>Reading your CV. This can take up to a minute.</p>
        </div>
      ) : (
        <div className="actions">
          <button className="button" disabled={!file}>
            Analyze my CV
          </button>
          {usage && (
            <span className="usage">
              {usage.remaining} of {usage.limit} free analyses left today
            </span>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
    </form>
  );
}

function Report({
  analysis,
  filename,
  onReset,
}: {
  analysis: Analysis;
  filename?: string;
  onReset: () => void;
}) {
  const { label, tone } = band(analysis.score);
  return (
    <article className="report" aria-live="polite">
      <header className="report-head">
        <span>Report{filename ? ` · ${filename}` : ""}</span>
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
    </article>
  );
}
