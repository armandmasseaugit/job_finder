"use client";

import { useState } from "react";
import { checkCvLength } from "@/lib/cv-length";

export default function LengthChecker() {
  const [text, setText] = useState("");
  const [senior, setSenior] = useState(false);
  const result = text.trim() ? checkCvLength(text, senior) : null;

  return (
    <div className="length-checker">
      <section className="panel length-form">
        <label htmlFor="cv-text" className="section-title">
          Paste the text of your CV
        </label>
        <textarea
          id="cv-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={12}
          placeholder="Open your CV, select all, copy, and paste it here."
        />
        <fieldset>
          <legend className="section-title">Your experience</legend>
          <label>
            <input
              type="radio"
              name="experience"
              checked={!senior}
              onChange={() => setSenior(false)}
            />
            Under 10 years
          </label>
          <label>
            <input
              type="radio"
              name="experience"
              checked={senior}
              onChange={() => setSenior(true)}
            />
            10 years or more
          </label>
        </fieldset>
        <p className="usage">
          Checked in your browser. Nothing is sent or stored.
        </p>
      </section>

      {result && (
        <section
          className="panel verdict"
          data-tone={result.tone}
          aria-live="polite"
        >
          <div className="score">
            <span className="score-value">{result.pages}</span>
            <span className="score-max">
              {result.pages === 1 ? "page" : "pages"} · {result.words} words ·
              target {result.targetPages}
            </span>
            <span className="score-band">{result.label}</span>
          </div>
          <blockquote>{result.advice}</blockquote>
        </section>
      )}
    </div>
  );
}
