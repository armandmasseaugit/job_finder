import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog — CV advice from CV Analyzer",
  description: "Practical, no-fluff advice to write a CV that gets read.",
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": "/blog/rss.xml" },
  },
};

export default function BlogIndex() {
  return (
    <>
      <header className="masthead">
        <Link href="/" className="wordmark" aria-label="CV Analyzer, home">
          CV<span className="wordmark-mark">/</span>Analyzer
        </Link>
        <Link href="/blog" className="masthead-note">
          Blog
        </Link>
      </header>
      <main className="page">
        <section className="hero">
          <p className="eyebrow">Blog</p>
          <h1>CV advice that gets read.</h1>
        </section>
        <ul className="post-list">
          {POSTS.map((post) => (
            <li key={post.slug}>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.description}</p>
              <time dateTime={post.date}>{post.date}</time>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
