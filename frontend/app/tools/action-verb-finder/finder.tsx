"use client";

import { useState } from "react";
import { findWeakPhrases } from "@/lib/action-verbs";

export default function VerbFinder() {
  const [text, setText] = useState("");
  const matches = text.trim() ? findWeakPhrases(text) : null;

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
        <p className="usage">
          Checked in your browser. Nothing is sent or stored.
        </p>
      </section>

      {matches && (
        <section className="panel verdict" aria-live="polite">
          {matches.length === 0 ? (
            <blockquote>
              None of the common weak phrases we check for were found. Read your
              bullets once more to make sure each opens with a strong verb.
            </blockquote>
          ) : (
            <ul>
              {matches.map((m) => (
                <li key={m.phrase}>
                  <strong>&ldquo;{m.phrase}&rdquo;</strong> ({m.count}×) →{" "}
                  {m.suggestions.join(", ")}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
