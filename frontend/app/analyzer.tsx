"use client";

import { useEffect, useState } from "react";
import { analyzeCv, getUsage, type Analysis, type Usage } from "@/lib/api";

export default function Analyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [usage, setUsage] = useState<Usage | null>(null);

  useEffect(() => {
    getUsage().then(setUsage);
  }, []);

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

  const limitReached = usage?.remaining === 0;

  return (
    <>
      {limitReached ? (
        <section className="card limit" aria-live="polite">
          <h2>You have used your {usage.limit} free analyses for today</h2>
          <p>
            Your free analyses come back tomorrow (midnight UTC). A Pro plan
            with more reviews and advanced advice is on its way.
          </p>
        </section>
      ) : (
        <form onSubmit={onSubmit} className="form">
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            required
            disabled={loading}
            onChange={(e) => {
              setFile(e.target.files?.[0] ?? null);
              setAnalysis(null);
              setError("");
            }}
          />
          <button disabled={loading || !file}>Analyze my CV</button>
          {usage && (
            <p className="usage">
              {usage.remaining} of {usage.limit} free analyses left today
            </p>
          )}
        </form>
      )}
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {loading && <p role="status">Analyzing… (up to a minute)</p>}
      {analysis && (
        <>
          <section className="card">
            <div className="score">
              {analysis.score} <small>/ 100</small>
            </div>
            <p>{analysis.verdict}</p>
          </section>
          <section className="card">
            <h2>Strengths</h2>
            <ul>
              {analysis.strengths.map((s, i) => (
                <li key={`${i}-${s}`}>{s}</li>
              ))}
            </ul>
          </section>
          <section className="card">
            <h2>Advice</h2>
            <ol>
              {analysis.advice.map((a, i) => (
                <li key={`${i}-${a.title}`}>
                  <strong>{a.title}</strong>
                  <div>{a.detail}</div>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}
    </>
  );
}
