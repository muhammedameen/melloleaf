import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import CategoryFilter from "@/components/blog/CategoryFilter";
import NewsletterSection from "@/components/sections/NewsletterSection";

export const metadata: Metadata = {
  title: "Sleep Guides & Articles | MelloLeaf Wellness Blog",
  description:
    "Science-backed sleep guides, ingredient breakdowns, and wellness articles to help you sleep better and wake up as your best self every day.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main style={{ backgroundColor: "#0A0B1E", minHeight: "100vh", paddingTop: 100 }}>
      {/* Hero header */}
      <div
        className="max-w-[1200px] mx-auto px-6 md:px-12"
        style={{ paddingTop: 80, paddingBottom: 60 }}
      >
        <p
          className="font-sans"
          style={{
            color: "#A78BFA",
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            marginBottom: 20,
          }}
        >
          ✦ Sleep Guides &amp; Articles
        </p>
        <h1
          className="font-heading"
          style={{
            fontWeight: 700,
            fontSize: "clamp(36px, 5vw, 56px)",
            color: "#F5F3FF",
            lineHeight: 1.1,
            marginBottom: 0,
          }}
        >
          Everything you need to know
          <br />
          about{" "}
          <span style={{ color: "#C084FC" }}>sleeping well.</span>
        </h1>
        <p
          className="font-sans"
          style={{
            fontSize: 18,
            color: "#9B8EC4",
            lineHeight: 1.75,
            maxWidth: 520,
            marginTop: 20,
          }}
        >
          Science-backed guides, ingredient breakdowns, and practical tips - all
          written to help you understand sleep and actually improve it.
        </p>
      </div>

      {/* Category filter + article grid */}
      <CategoryFilter posts={posts} />

      {/* Newsletter */}
      <NewsletterSection />
    </main>
  );
}
