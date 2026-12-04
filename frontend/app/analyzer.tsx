"use client";

import { useState } from "react";
import { analyzeCv, type Analysis } from "@/lib/api";

export default function Analyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
    }
  }

  return (
    <>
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
      </form>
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
