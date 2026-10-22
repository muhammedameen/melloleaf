import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowLeft, Clock, Moon } from "lucide-react";
import Image from "next/image";
import {
  getAllPosts,
  getPostBySlug,
  getPostsByCategory,
  extractHeadings,
  formatDate,
  CATEGORY_GRADIENTS,
  DEFAULT_GRADIENT,
} from "@/lib/blog";
import { compileMDX } from "@/lib/mdx";
import TableOfContents from "@/components/blog/TableOfContents";
import ShareButtons from "@/components/blog/ShareButtons";
import KeyTakeaways from "@/components/blog/KeyTakeaways";

// ─── Static params ────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} | MelloLeaf Blog`,
    description: post.description,
  };
}

// ─── Slug → hero photo map ────────────────────────────────────────────────────

const SLUG_HERO_IMAGES: Record<string, string> = {
  "melatonin-guide": "/images/melatonin.jpeg",
  "sleep-hygiene-tips": "/images/Melly_tin_bedside.jpeg",
  "why-sleep-matters": "/images/Milky_Way_over.jpeg",
};

// ─── Hero image area ──────────────────────────────────────────────────────────

function HeroImageArea({ category, slug }: { category: string; slug: string }) {
  const gradient = CATEGORY_GRADIENTS[category] ?? DEFAULT_GRADIENT;
  const heroPhoto = SLUG_HERO_IMAGES[slug];

  return (
    <div
      style={{
        height: "clamp(240px, 30vw, 360px)",
        borderRadius: 20,
        overflow: "hidden",
        position: "relative",
        background: gradient,
        margin: "32px 0",
      }}
    >
      {heroPhoto ? (
        <>
          <Image
            src={heroPhoto}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            style={{ objectFit: "cover", objectPosition: "center", filter: "brightness(0.72) saturate(0.85)" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(10,11,30,0.15) 0%, rgba(10,11,30,0.5) 100%)" }} />
        </>
      ) : (
        <>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 60%, rgba(192,132,252,0.12) 0%, transparent 65%)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.08 }}>
            <Moon size={160} color="#C084FC" strokeWidth={0.8} />
          </div>
        </>
      )}
      <div style={{
        position: "absolute",
        bottom: 20,
        left: 20,
        background: "rgba(10,11,30,0.7)",
        border: "1px solid rgba(192,132,252,0.2)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderRadius: 999,
        padding: "6px 14px",
        fontSize: 12,
        fontWeight: 600,
        color: "#C084FC",
        textTransform: "uppercase",
        letterSpacing: "0.06em",
      }} className="font-sans">
        {category}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const { content } = await compileMDX(post.content);
  const headings = extractHeadings(post.content);
  const relatedPosts = getPostsByCategory(post.category)
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <main style={{ backgroundColor: "#0A0B1E", minHeight: "100vh", paddingTop: 100 }}>
      <div
        className="max-w-[1200px] mx-auto px-6 md:px-12 blog-article-layout"
        style={{ paddingTop: 48, paddingBottom: 80 }}
      >
        {/* ── LEFT: Article ── */}
        <article className="blog-article-main">
          {/* Breadcrumb */}
          <nav style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 24 }}>
            <Link href="/" className="font-sans breadcrumb-link" style={{ fontSize: 12, color: "#5B5280", textDecoration: "none" }}>
              Home
            </Link>
            <ChevronRight size={12} color="#3D3A52" strokeWidth={1.8} />
            <Link href="/blog" className="font-sans breadcrumb-link" style={{ fontSize: 12, color: "#5B5280", textDecoration: "none" }}>
              Blog
            </Link>
            <ChevronRight size={12} color="#3D3A52" strokeWidth={1.8} />
            <span className="font-sans" style={{ fontSize: 12, color: "#9B8EC4" }}>
              {post.category}
            </span>
          </nav>

          {/* Meta row */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span className="font-sans" style={{
              background: "rgba(192,132,252,0.15)",
              border: "1px solid rgba(192,132,252,0.3)",
              color: "#C084FC",
              borderRadius: 999,
              fontSize: 10,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              padding: "4px 10px",
            }}>
              {post.category}
            </span>
            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#3D3A52", flexShrink: 0 }} />
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Clock size={11} color="#5B5280" strokeWidth={1.8} />
              <span className="font-sans" style={{ fontSize: 13, color: "#5B5280" }}>{post.readingTime}</span>
            </div>
            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#3D3A52", flexShrink: 0 }} />
            <span className="font-sans" style={{ fontSize: 13, color: "#5B5280" }}>
              {formatDate(post.date)}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-heading" style={{
            fontWeight: 700,
            fontSize: "clamp(28px, 4vw, 48px)",
            color: "#F5F3FF",
            lineHeight: 1.15,
            marginTop: 20,
            marginBottom: 16,
          }}>
            {post.title}
          </h1>

          {/* Description */}
          <p className="font-sans" style={{
            fontSize: 20,
            fontStyle: "italic",
            color: "#9B8EC4",
            lineHeight: 1.7,
            marginBottom: 32,
            paddingBottom: 32,
            borderBottom: "1px solid rgba(192,132,252,0.08)",
          }}>
            {post.description}
          </p>

          {/* Author row */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #C084FC, #A78BFA)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <span className="font-heading" style={{ fontSize: 14, fontWeight: 700, color: "#0A0B1E" }}>
                ML
              </span>
            </div>
            <div>
              <div className="font-heading" style={{ fontSize: 15, fontWeight: 600, color: "#F5F3FF" }}>
                {post.author}
              </div>
              <div className="font-sans" style={{ fontSize: 12, color: "#5B5280" }}>
                {post.authorRole}
              </div>
            </div>
            <div style={{ flex: 1 }} />
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              background: "rgba(192,132,252,0.06)",
              border: "1px solid rgba(192,132,252,0.1)",
              borderRadius: 999,
              padding: "5px 12px",
            }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
              <span className="font-sans" style={{ fontSize: 11, fontWeight: 500, color: "#7C6FA0" }}>
                NSF Sourced
              </span>
            </div>
          </div>

          {/* Hero image */}
          <HeroImageArea category={post.category} slug={post.slug} />

          {/* Key Takeaways (from frontmatter) */}
          {post.keyTakeaways.length > 0 && (
            <KeyTakeaways items={post.keyTakeaways} />
          )}

          {/* Article body */}
          <div className="prose max-w-none">
            {content}
          </div>

          {/* Tags */}
          {post.tags.length > 0 && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 48 }}>
              {post.tags.map((tag) => (
                <span key={tag} className="font-sans" style={{
                  background: "rgba(192,132,252,0.06)",
                  border: "1px solid rgba(192,132,252,0.12)",
                  color: "#7C6FA0",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 500,
                  padding: "5px 14px",
                }}>
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Share */}
          <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid rgba(192,132,252,0.08)" }}>
            <ShareButtons slug={post.slug} title={post.title} />
          </div>

          {/* Back to blog */}
          <div style={{ marginTop: 32 }}>
            <Link
              href="/blog"
              className="font-heading"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                textDecoration: "none",
                color: "#A78BFA",
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              <ArrowLeft size={14} strokeWidth={2} />
              Back to all articles
            </Link>
          </div>
        </article>

        {/* ── RIGHT: Sidebar ── */}
        <aside className="blog-sidebar" style={{ position: "sticky", top: 100, alignSelf: "flex-start" }}>
          {/* Table of contents */}
          <TableOfContents headings={headings} />

          {/* Related articles */}
          {relatedPosts.length > 0 && (
            <div style={{
              background: "#111236",
              border: "1px solid rgba(192,132,252,0.1)",
              borderRadius: 16,
              padding: 24,
              marginBottom: 20,
            }}>
              <p className="font-heading" style={{ fontSize: 14, fontWeight: 600, color: "#F5F3FF", marginBottom: 16 }}>
                Related articles
              </p>
              {relatedPosts.map((rp, idx) => (
                <Link
                  key={rp.slug}
                  href={`/blog/${rp.slug}`}
                  className="related-article-link"
                  style={{
                    display: "flex",
                    gap: 12,
                    padding: "12px 0",
                    borderBottom: idx < relatedPosts.length - 1
                      ? "1px solid rgba(192,132,252,0.06)"
                      : "none",
                    textDecoration: "none",
                    transition: "transform 0.2s ease",
                  }}
                >
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 10,
                    background: CATEGORY_GRADIENTS[rp.category] ?? DEFAULT_GRADIENT,
                    flexShrink: 0,
                  }} />
                  <div>
                    <div className="font-heading" style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#F5F3FF",
                      lineHeight: 1.4,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical" as const,
                      overflow: "hidden",
                    }}>
                      {rp.title}
                    </div>
                    <div className="font-sans" style={{ fontSize: 11, color: "#5B5280", marginTop: 4 }}>
                      {rp.readingTime}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Melly CTA */}
          <div style={{
            background: "rgba(192,132,252,0.06)",
            border: "1px solid rgba(192,132,252,0.15)",
            borderRadius: 16,
            padding: 24,
            textAlign: "center",
          }}>
            <div style={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              background: "rgba(192,132,252,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
            }}>
              <Moon size={24} color="#C084FC" strokeWidth={1.8} />
            </div>
            <h3 className="font-heading" style={{
              fontSize: 16,
              fontWeight: 600,
              color: "#F5F3FF",
              marginTop: 12,
              marginBottom: 8,
            }}>
              Sleep better tonight
            </h3>
            <p className="font-sans" style={{
              fontSize: 13,
              color: "#9B8EC4",
              lineHeight: 1.6,
              marginBottom: 16,
            }}>
              Melly is launching soon on Amazon, Flipkart, and more.
            </p>
            <Link
              href="/product"
              className="font-heading sidebar-cta-btn"
              style={{
                display: "block",
                background: "#C084FC",
                color: "#0A0B1E",
                borderRadius: 12,
                padding: "12px 0",
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
                textAlign: "center",
                transition: "background 0.2s ease",
              }}
            >
              Get notified →
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
