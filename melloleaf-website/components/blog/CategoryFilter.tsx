"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, ArrowRight, Clock, Moon, Sparkles, Leaf } from "lucide-react";
import Link from "next/link";
import ArticleCard from "./ArticleCard";
import type { BlogPost } from "@/lib/blog";
import { CATEGORY_GRADIENTS, CATEGORY_ICONS, DEFAULT_GRADIENT } from "@/lib/blog-config";

const CATEGORIES = [
  "All",
  "Sleep Science",
  "Sleep Hygiene",
  "Ingredients",
  "Mental Health",
  "Productivity",
  "Nutrition",
];

function FeaturedCard({ post }: { post: BlogPost }) {
  const gradient = CATEGORY_GRADIENTS[post.category] ?? DEFAULT_GRADIENT;
  const iconName = CATEGORY_ICONS[post.category] ?? "Moon";

  const IconComp = iconName === "Moon" ? Moon : iconName === "Sparkles" ? Sparkles : Leaf;

  return (
    <Link href={`/blog/${post.slug}`} style={{ textDecoration: "none", display: "block", marginBottom: 48 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="blog-article-card"
        style={{
          background: "#111236",
          border: "1px solid rgba(192,132,252,0.12)",
          borderRadius: 24,
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "1fr 340px",
          cursor: "pointer",
        }}
      >
        {/* Left: content */}
        <div style={{ padding: "40px 40px 40px 40px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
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
            <span style={{ width: 3, height: 3, borderRadius: "50%", background: "#3D3A52" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Clock size={11} color="#5B5280" strokeWidth={1.8} />
              <span className="font-sans" style={{ fontSize: 12, color: "#5B5280" }}>{post.readingTime}</span>
            </div>
          </div>

          <h2 className="font-heading" style={{
            fontWeight: 700,
            fontSize: "clamp(22px, 2.5vw, 30px)",
            color: "#F5F3FF",
            lineHeight: 1.25,
            marginBottom: 16,
          }}>
            {post.title}
          </h2>

          <p className="font-sans" style={{
            fontSize: 15,
            color: "#9B8EC4",
            lineHeight: 1.75,
            marginBottom: 28,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical" as const,
            overflow: "hidden",
          }}>
            {post.description}
          </p>

          <div className="flex items-center read-link font-heading" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontSize: 14,
            fontWeight: 600,
            color: "#A78BFA",
            transition: "all 0.2s ease",
          }}>
            Read article
            <ArrowRight size={14} strokeWidth={2} />
          </div>
        </div>

        {/* Right: visual */}
        <div style={{ background: gradient, position: "relative", overflow: "hidden", minHeight: 280 }}>
          <div style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: 0.12,
          }}>
            <IconComp size={120} color="rgba(192,132,252,1)" strokeWidth={1} />
          </div>
          <div style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at 60% 50%, rgba(192,132,252,0.1) 0%, transparent 70%)",
          }} />
        </div>
      </motion.div>
    </Link>
  );
}

const cardVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function CategoryFilter({ posts }: { posts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const featured = posts.find((p) => p.featured);

  const filteredPosts =
    activeCategory === "All"
      ? posts.filter((p) => p.slug !== featured?.slug)
      : posts.filter((p) => p.category === activeCategory);

  const showFeatured =
    activeCategory === "All" ||
    (featured && featured.category === activeCategory);

  return (
    <>
      {/* Category filter bar */}
      <div style={{
        position: "sticky",
        top: 72,
        zIndex: 40,
        background: "rgba(10,11,30,0.9)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(192,132,252,0.08)",
        padding: "16px 0",
        marginBottom: 48,
      }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="no-scrollbar" style={{
            display: "flex",
            gap: 8,
            overflowX: "auto",
          }}>
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="font-sans category-filter-btn"
                  style={{
                    background: isActive ? "#C084FC" : "#111236",
                    color: isActive ? "#0A0B1E" : "#9B8EC4",
                    border: isActive ? "none" : "1px solid rgba(192,132,252,0.1)",
                    borderRadius: 999,
                    padding: "8px 18px",
                    fontSize: 13,
                    fontWeight: 500,
                    whiteSpace: "nowrap",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12" style={{ paddingBottom: 80 }}>
        {/* Featured card */}
        {showFeatured && featured && <FeaturedCard post={featured} />}

        {/* Grid heading */}
        <h2 className="font-heading" style={{
          fontSize: 22,
          fontWeight: 600,
          color: "#F5F3FF",
          marginBottom: 24,
        }}>
          {activeCategory === "All" ? "All Articles" : `${activeCategory} Articles`}
        </h2>

        {/* Grid or empty state */}
        {filteredPosts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <BookOpen size={48} color="rgba(192,132,252,0.2)" strokeWidth={1.5} style={{ margin: "0 auto" }} />
            <h3 className="font-heading" style={{ fontSize: 20, fontWeight: 600, color: "#F5F3FF", marginTop: 16 }}>
              No articles in this category yet
            </h3>
            <p className="font-sans" style={{ fontSize: 14, color: "#9B8EC4", marginTop: 8 }}>
              Check back soon - we publish new sleep guides every week.
            </p>
            <button
              onClick={() => setActiveCategory("All")}
              className="font-heading"
              style={{
                marginTop: 24,
                background: "rgba(192,132,252,0.08)",
                border: "1px solid rgba(192,132,252,0.2)",
                color: "#C084FC",
                borderRadius: 999,
                padding: "10px 24px",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              View all articles
            </button>
          </div>
        ) : (
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {filteredPosts.map((post) => (
              <motion.div key={post.slug} variants={itemVariants}>
                <ArticleCard post={post} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </>
  );
}
