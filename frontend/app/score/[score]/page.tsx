import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { parseScore, SCORE_PARAMS } from "@/lib/score";

export function generateStaticParams() {
  return SCORE_PARAMS;
}

export async function generateMetadata({
  params,
}: PageProps<"/score/[score]">): Promise<Metadata> {
  const score = parseScore((await params).score);
  if (score === null) return {};
  const title = `My CV scored ${score}/100 on Red Pen`;
  const description =
    "Get a free score out of 100 and concrete advice on your own CV.";
  return {
    title,
    description,
    robots: { index: false },
    openGraph: { title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ScorePage({
  params,
}: PageProps<"/score/[score]">) {
  const score = parseScore((await params).score);
  if (score === null) notFound();
  return (
    <main className="page">
      <h1>My CV scored {score}/100</h1>
      <p>
        How would yours do? Get a recruiter&apos;s score and advice for free.
      </p>
      <Link href="/" className="button">
        Check my CV
      </Link>
    </main>
  );
}
