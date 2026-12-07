import { loadFont as loadMono } from "@remotion/google-fonts/IBMPlexMono";
import { loadFont as loadSans } from "@remotion/google-fonts/IBMPlexSans";
import { loadFont as loadSerif } from "@remotion/google-fonts/Newsreader";
import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Same identity as the site: warm paper, ink, one vermilion pen.
const PAPER = "#f3efe6";
const CARD = "#fbf9f4";
const INK = "#1a1814";
const SOFT = "#5b564c";
const RULE = "#d9d2c3";
const PEN = "#c8401c";

const serif = loadSerif("normal", { weights: ["500"], subsets: ["latin"] });
loadSerif("italic", { weights: ["500"], subsets: ["latin"] });
const sans = loadSans("normal", { weights: ["400", "500"], subsets: ["latin"] });
const mono = loadMono("normal", { weights: ["500"], subsets: ["latin"] });

export type BeforeAfterProps = {
  hook: string; // *word* is set in red italics
  before: string;
  after: string;
  highlight: string; // part of `after` underlined by the pen
  takeaway: string;
  cta: string;
};

// Scene timings, in frames at 30 fps.
const HOOK = 0;
const BEFORE = 75;
const AFTER = 225;
const TAKEAWAY = 420;
const END = 510;
export const DURATION = 630;

const ease = Easing.bezier(0.65, 0, 0.35, 1);

function progress(frame: number, from: number, length: number) {
  return interpolate(frame, [from, from + length], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
}

function Rise({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  return (
    <div style={{ opacity: s, transform: `translateY(${(1 - s) * 40}px)` }}>
      {children}
    </div>
  );
}

function Label({ children, color = SOFT }: { children: ReactNode; color?: string }) {
  return (
    <div
      style={{
        fontFamily: mono.fontFamily,
        fontSize: 42,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color,
        marginBottom: 28,
      }}
    >
      {children}
    </div>
  );
}

function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, i) =>
        part.startsWith("*") ? (
          <em key={i} style={{ color: PEN }}>
            {part.slice(1, -1)}
          </em>
        ) : (
          part
        ),
      )}
    </>
  );
}

const card: CSSProperties = {
  background: CARD,
  border: `2px solid ${INK}`,
  boxShadow: `14px 14px 0 ${INK}`,
  borderRadius: 8,
  padding: "64px 64px",
};

const cvText: CSSProperties = {
  fontFamily: sans.fontFamily,
  fontSize: 72,
  lineHeight: 1.4,
  color: INK,
};

function Hook({ text }: { text: string }) {
  return (
    <Rise>
      <div
        style={{
          fontFamily: serif.fontFamily,
          fontSize: 150,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          color: INK,
        }}
      >
        <Emphasis text={text} />
      </div>
    </Rise>
  );
}

function Before({ text }: { text: string }) {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  // The pen strikes the line word by word, from left to right.
  const strike = progress(frame, 60, 40) * words.length;
  return (
    <Rise>
      <Label>Before</Label>
      <div style={card}>
        <div style={cvText}>
          {words.map((word, i) => {
            const done = Math.min(Math.max(strike - i, 0), 1);
            return (
              <span
                key={i}
                style={{
                  color: done > 0 ? SOFT : INK,
                  backgroundImage: `linear-gradient(${PEN}, ${PEN})`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "0 58%",
                  backgroundSize: `${done * 100}% 8px`,
                }}
              >
                {word}{" "}
              </span>
            );
          })}
        </div>
      </div>
      <div
        style={{
          marginTop: 44,
          fontFamily: serif.fontFamily,
          fontStyle: "italic",
          fontSize: 76,
          color: PEN,
          opacity: progress(frame, 105, 15),
        }}
      >
        A duty. Not a result.
      </div>
    </Rise>
  );
}

function After({ text, highlight }: { text: string; highlight: string }) {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  const start = text.indexOf(highlight);
  let offset = 0;
  return (
    <Rise>
      <Label color={PEN}>After</Label>
      <div style={card}>
        <div style={cvText}>
          {words.map((word, i) => {
            const at = offset;
            offset += word.length + 1;
            const marked = start >= 0 && at >= start && at < start + highlight.length;
            const shown = progress(frame, 15 + i * 4, 10);
            const underline = progress(frame, 120, 25);
            return (
              <span
                key={i}
                style={{
                  opacity: shown,
                  backgroundImage: marked
                    ? `linear-gradient(${PEN}, ${PEN})`
                    : undefined,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "0 92%",
                  backgroundSize: marked ? `${underline * 100}% 7px` : undefined,
                }}
              >
                {word}{" "}
              </span>
            );
          })}
        </div>
      </div>
    </Rise>
  );
}

function Takeaway({ text }: { text: string }) {
  return (
    <Rise>
      <div
        style={{
          fontFamily: serif.fontFamily,
          fontSize: 140,
          lineHeight: 1.08,
          letterSpacing: "-0.03em",
          color: INK,
          borderLeft: `14px solid ${PEN}`,
          paddingLeft: 48,
        }}
      >
        {text}
      </div>
    </Rise>
  );
}

function End({ cta }: { cta: string }) {
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 90 }}>
      <Rise>
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: serif.fontFamily,
              fontSize: 120,
              fontWeight: 500,
              letterSpacing: "-0.03em",
              color: INK,
            }}
          >
            CV<span style={{ color: PEN, fontStyle: "italic" }}>/</span>Analyzer
          </div>
          <div style={{ fontFamily: sans.fontFamily, fontSize: 56, color: SOFT, marginTop: 30 }}>
            {cta}
          </div>
          <div
            style={{
              fontFamily: mono.fontFamily,
              fontSize: 40,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: PEN,
              marginTop: 60,
            }}
          >
            Link in bio
          </div>
        </div>
      </Rise>
    </AbsoluteFill>
  );
}

function Scene({ from, to, children }: { from: number; to: number; children: ReactNode }) {
  const frame = useCurrentFrame();
  const out = progress(frame, to - 12, 12);
  return (
    <Sequence from={from} durationInFrames={to - from}>
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 90px", opacity: 1 - out }}>
        {children}
      </AbsoluteFill>
    </Sequence>
  );
}

export function BeforeAfter(props: BeforeAfterProps) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      {/* Margin rule, like a sheet of paper. */}
      <div
        style={{ position: "absolute", top: 0, bottom: 0, left: 60, width: 3, background: RULE }}
      />
      <Scene from={HOOK} to={BEFORE}>
        <Hook text={props.hook} />
      </Scene>
      <Scene from={BEFORE} to={AFTER}>
        <Before text={props.before} />
      </Scene>
      <Scene from={AFTER} to={TAKEAWAY}>
        <After text={props.after} highlight={props.highlight} />
      </Scene>
      <Scene from={TAKEAWAY} to={END}>
        <Takeaway text={props.takeaway} />
      </Scene>
      <Sequence from={END}>
        <End cta={props.cta} />
      </Sequence>
      {/* Progress bar: keeps viewers watching to the end. */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: 10,
          width: `${(frame / DURATION) * 100}%`,
          background: PEN,
        }}
      />
    </AbsoluteFill>
  );
}
