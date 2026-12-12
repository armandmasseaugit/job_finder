"use client";

import { useState } from "react";
import { matchKeywords } from "@/lib/cv-keywords";

export default function KeywordChecker() {
  const [cv, setCv] = useState("");
  const [offer, setOffer] = useState("");
  const match = cv.trim() && offer.trim() ? matchKeywords(cv, offer) : null;
  const result =
    match && match.matched.length + match.missing.length > 0 ? match : null;
  const noKeywords = match !== null && result === null;

  return (
    <div className="length-checker">
      <section className="panel length-form">
        <label htmlFor="offer-text" className="section-title">
          Paste the job offer
        </label>
        <textarea
          id="offer-text"
          value={offer}
          onChange={(e) => setOffer(e.target.value)}
          rows={8}
        />
        <label htmlFor="cv-text" className="section-title">
          Paste the text of your CV
        </label>
        <textarea
          id="cv-text"
          value={cv}
          onChange={(e) => setCv(e.target.value)}
          rows={8}
        />
        <p className="usage">
          Checked in your browser. Nothing is sent or stored.
        </p>
      </section>

      {noKeywords && (
        <p className="usage" aria-live="polite">
          No key words found in the offer. Paste the full job description.
        </p>
      )}

      {result && (
        <section
          className="panel verdict"
          data-tone={
            result.percent >= 70
              ? "good"
              : result.percent >= 40
                ? "warn"
                : "bad"
          }
          aria-live="polite"
        >
          <div className="score">
            <span className="score-value">{result.percent}%</span>
            <span className="score-max">of the offer&apos;s key words</span>
          </div>
          <blockquote>
            {result.missing.length > 0 ? (
              <>
                Missing from your CV:{" "}
                <strong>{result.missing.join(", ")}</strong>. Add the ones that
                are true for you, in context.
              </>
            ) : (
              "Every key word of the offer appears in your CV."
            )}
          </blockquote>
          {result.matched.length > 0 && (
            <p className="usage">Found: {result.matched.join(", ")}</p>
          )}
        </section>
      )}
    </div>
  );
}
