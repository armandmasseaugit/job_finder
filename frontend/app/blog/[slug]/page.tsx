import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, getPost } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title} — CV Analyzer`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      siteName: "CV Analyzer",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
    },
  };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <header className="masthead">
        <Link href="/" className="wordmark" aria-label="CV Analyzer, home">
          CV<span className="wordmark-mark">/</span>Analyzer
        </Link>
        <Link href="/blog" className="masthead-note">
          Blog
        </Link>
      </header>
      <main className="page article">
        <article>
          <p className="eyebrow">
            <time dateTime={post.date}>{post.date}</time>
          </p>
          <h1>{post.title}</h1>
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </section>
          ))}
        </article>
        <aside className="cta">
          <h2>See how your own CV scores</h2>
          <p>Free, no account needed. Get a score and the fixes that matter.</p>
          <Link href="/">Analyze my CV</Link>
        </aside>
      </main>
    </>
  );
}
