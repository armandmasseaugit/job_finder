import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { POSTS, getPost, type Block } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";
import styles from "../article.module.css";

// Turns [text](href) into links; internal paths use next/link.
function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    parts.push(text.slice(last, match.index));
    const [, label, href] = match;
    parts.push(
      href.startsWith("/") ? (
        <Link key={match.index} href={href}>
          {label}
        </Link>
      ) : (
        <a key={match.index} href={href} rel="noopener">
          {label}
        </a>
      ),
    );
    last = match.index + match[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") {
    return (
      <p>
        <Inline text={block} />
      </p>
    );
  }
  if ("list" in block) {
    return (
      <ul className={styles.list}>
        {block.list.map((item) => (
          <li key={item}>
            <Inline text={item} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className={styles.rewrite}>
      <div>
        <span className={`${styles.label} ${styles.before}`}>Before</span>
        {block.before}
      </div>
      <div>
        <span className={`${styles.label} ${styles.after}`}>After</span>
        {block.after}
      </div>
      <div className={styles.why}>
        <span className={styles.label}>Why it works</span>
        <Inline text={block.why} />
      </div>
    </div>
  );
}

const blockKey = (block: Block, index: number) =>
  typeof block === "string" ? block : index;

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
  const faqData = post.faq && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {faqData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
        />
      )}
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
              {section.blocks.map((block, i) => (
                <BlockView key={blockKey(block, i)} block={block} />
              ))}
              {section.subsections?.map((sub) => (
                <div key={sub.heading} className={styles.subsection}>
                  <h3>{sub.heading}</h3>
                  {sub.blocks.map((block, i) => (
                    <BlockView key={blockKey(block, i)} block={block} />
                  ))}
                </div>
              ))}
            </section>
          ))}
          {post.faq && (
            <section>
              <h2>Frequently asked questions</h2>
              <dl className={styles.faq}>
                {post.faq.map((item) => (
                  <div key={item.question}>
                    <dt>{item.question}</dt>
                    <dd>{item.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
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
