"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Clock, BookOpen, ArrowRight } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const topics = [
  "Sleep Basics",
  "Sleep Hygiene",
  "Melatonin",
  "Mental Health",
  "Ingredients",
  "Sleep Cycles",
  "Productivity",
  "Immunity",
  "Morning Routine",
  "Sleep Science",
];

const articleCards = [
  {
    gradient: "linear-gradient(135deg, #0d1525 0%, #0a1020 100%)",
    category: "Sleep Hygiene",
    readTime: "5 min read",
    tags: ["Sleep Hygiene", "Habits", "Practical Tips"],
    title: "10 Sleep Hygiene Habits That Actually Work (Backed by Science)",
    excerpt:
      "Not all sleep advice is equal. These 10 habits are the ones with the strongest evidence behind them - practical, realistic, and effective from the first week.",
    href: "/blog/sleep-hygiene-tips",
    decoration: "screen",
    image: "/images/Melly_tin_bedside.jpeg",
  },
  {
    gradient: "linear-gradient(135deg, #150d25 0%, #100a20 100%)",
    category: "Ingredients",
    readTime: "7 min read",
    tags: ["Melatonin", "Ingredients", "Sleep Science"],
    title: "Melatonin: What It Is, How It Works, and Why It Helps You Sleep",
    excerpt:
      "Melatonin is one of the most studied sleep supplements in the world. Here is a plain-language guide to what it actually does, what the research says, and how to use it effectively.",
    href: "/blog/melatonin-guide",
    decoration: "moon",
    image: "/images/melatonin.jpeg",
  },
];

// ─── SVG Decorations for card image areas ─────────────────────────────────────

function NeuralDecoration() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" aria-hidden>
      <circle cx="60" cy="60" r="38" stroke="rgba(192,132,252,0.12)" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="22" stroke="rgba(192,132,252,0.1)" strokeWidth="1" />
      {[0,60,120,180,240,300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 60 + 22 * Math.cos(rad);
        const y1 = 60 + 22 * Math.sin(rad);
        const x2 = 60 + 38 * Math.cos(rad);
        const y2 = 60 + 38 * Math.sin(rad);
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(192,132,252,0.15)" strokeWidth="1" />
            <circle cx={x2} cy={y2} r="3" fill="rgba(192,132,252,0.2)" />
          </g>
        );
      })}
      <circle cx="60" cy="60" r="5" fill="rgba(192,132,252,0.35)" />
    </svg>
  );
}

function ScreenDecoration() {
  return (
    <svg width="110" height="90" viewBox="0 0 110 90" fill="none" aria-hidden>
      {/* Screen frame */}
      <rect x="10" y="8" width="90" height="58" rx="6" stroke="rgba(167,139,250,0.2)" strokeWidth="1.5" />
      <rect x="16" y="14" width="78" height="46" rx="3" fill="rgba(167,139,250,0.05)" />
      {/* Screen stand */}
      <line x1="55" y1="66" x2="55" y2="78" stroke="rgba(167,139,250,0.15)" strokeWidth="2" />
      <line x1="38" y1="78" x2="72" y2="78" stroke="rgba(167,139,250,0.15)" strokeWidth="2" />
      {/* Blue light rays */}
      {[-40,-20,0,20,40].map((angle, i) => {
        const rad = ((angle - 90) * Math.PI) / 180;
        const len = 22 + i * 2;
        return (
          <line
            key={i}
            x1="55" y1="37"
            x2={55 + len * Math.cos(rad)}
            y2={37 + len * Math.sin(rad)}
            stroke="rgba(167,139,250,0.12)"
            strokeWidth="1"
            strokeLinecap="round"
          />
        );
      })}
      {/* Notification dot */}
      <circle cx="82" cy="18" r="5" fill="rgba(192,132,252,0.3)" />
    </svg>
  );
}

function MoonDecoration() {
  return (
    <svg width="110" height="110" viewBox="0 0 110 110" fill="none" aria-hidden>
      {/* Stars */}
      {[[18,22],[88,18],[25,80],[92,72],[55,15],[75,88]].map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r={i % 2 === 0 ? 1.5 : 1} fill="rgba(192,132,252,0.4)" />
      ))}
      {/* Crescent moon */}
      <circle cx="55" cy="55" r="24" fill="rgba(192,132,252,0.12)" />
      <circle cx="68" cy="48" r="20" fill="#100a20" />
      {/* Glow */}
      <circle cx="55" cy="55" r="24" stroke="rgba(192,132,252,0.15)" strokeWidth="1" fill="none" />
    </svg>
  );
}

const decorationMap: Record<string, React.ReactNode> = {
  neural: <NeuralDecoration />,
  screen: <ScreenDecoration />,
  moon: <MoonDecoration />,
};

// ─── Animation variants ────────────────────────────────────────────────────────

const cardContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// ─── Small reusable pieces ─────────────────────────────────────────────────────

function TagPill({ text, small = false }: { text: string; small?: boolean }) {
  return (
    <span
      className="font-sans"
      style={{
        background: "rgba(192,132,252,0.08)",
        border: "1px solid rgba(192,132,252,0.15)",
        color: "#A78BFA",
        borderRadius: 999,
        padding: small ? "3px 10px" : "4px 12px",
        fontSize: small ? 10 : 11,
        fontWeight: 500,
        whiteSpace: "nowrap" as const,
      }}
    >
      {text}
    </span>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function BlogPreviewSection() {
  return (
    <section
      className="relative w-full"
      id="learn"
      style={{
        backgroundColor: "#0F1128",
        borderTop: "1px solid rgba(192,132,252,0.06)",
        paddingTop: "clamp(80px, 10vw, 120px)",
        paddingBottom: "clamp(80px, 10vw, 120px)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">

        {/* ── PART 1: Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          {/* Left */}
          <div>
            <span
              className="font-sans uppercase tracking-[0.12em]"
              style={{ fontSize: 11, color: "#A78BFA" }}
            >
              ✦ Learn
            </span>
            <h2
              className="font-heading text-textPrimary mt-4"
              style={{ fontWeight: 600, fontSize: "clamp(34px, 4.5vw, 52px)", lineHeight: 1.15 }}
            >
              Everything you need to
              <br />
              know about{" "}
              <span style={{ color: "#C084FC" }}>sleeping well.</span>
            </h2>
            <p
              className="font-sans text-textSecondary mt-5"
              style={{ fontSize: "clamp(16px, 1.5vw, 18px)", maxWidth: 480, lineHeight: 1.75 }}
            >
              Science-backed guides and articles to help you understand sleep,
              fix what&apos;s broken, and wake up as the best version of
              yourself - every day.
            </p>
          </div>

          {/* Right - Browse all CTA */}
          <div className="self-start md:self-end flex-shrink-0">
            <Link
              href="/blog"
              className="ghost-cta font-heading inline-block"
              style={{
                border: "1px solid rgba(192,132,252,0.3)",
                color: "#A78BFA",
                borderRadius: 999,
                padding: "12px 24px",
                fontSize: 14,
                fontWeight: 500,
                textDecoration: "none",
                whiteSpace: "nowrap",
                transition: "all 0.25s ease",
              }}
            >
              Browse all articles →
            </Link>
          </div>
        </motion.div>

        {/* ── PART 2: Featured Article ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          style={{ marginTop: 64 }}
        >
          <Link
            href="/blog/why-sleep-matters"
            className="blog-card block"
            style={{
              background: "#0A0B1E",
              border: "1px solid rgba(192,132,252,0.1)",
              borderRadius: 28,
              overflow: "hidden",
              display: "grid",
              gridTemplateColumns: "1fr",
              minHeight: 320,
              textDecoration: "none",
              transition: "all 0.35s ease",
              cursor: "pointer",
            }}
          >
            <style>{`
              @media (min-width: 768px) {
                .featured-grid { grid-template-columns: 1fr 1fr !important; }
              }
            `}</style>
            <div
              className="featured-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                minHeight: 320,
              }}
            >
              {/* Left - image area */}
              <div
                className="relative overflow-hidden"
                style={{ minHeight: 280 }}
              >
                <Image
                  src="/images/Milky_Way_over.jpeg"
                  alt="Moonlit sky - why sleep matters"
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  style={{
                    objectFit: "cover",
                    objectPosition: "center 40%",
                    filter: "saturate(0.85) brightness(0.72)",
                  }}
                />
                {/* Dark overlay so text badges are legible */}
                <div
                  aria-hidden
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(10,11,30,0.35) 0%, transparent 35%, transparent 55%, rgba(10,11,30,0.65) 100%)",
                  }}
                />
                {/* Lavender tint */}
                <div
                  aria-hidden
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: "rgba(167,139,250,0.07)", mixBlendMode: "overlay" }}
                />
                {/* Category badge */}
                <span
                  className="absolute font-sans z-10"
                  style={{
                    top: 24,
                    left: 24,
                    background: "rgba(10,11,30,0.75)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    border: "1px solid rgba(192,132,252,0.3)",
                    color: "#C084FC",
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "5px 14px",
                  }}
                >
                  Featured · Sleep Basics
                </span>
                {/* Reading time badge */}
                <span
                  className="absolute font-sans flex items-center z-10"
                  style={{
                    bottom: 24,
                    left: 24,
                    background: "rgba(10,11,30,0.8)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    border: "1px solid rgba(192,132,252,0.15)",
                    color: "#9B8EC4",
                    borderRadius: 999,
                    fontSize: 11,
                    padding: "5px 12px",
                    gap: 5,
                  }}
                >
                  <Clock size={11} style={{ color: "#A78BFA" }} />
                  8 min read
                </span>
              </div>

              {/* Right - content */}
              <div
                className="flex flex-col justify-center"
                style={{ padding: "clamp(32px, 4vw, 48px)" }}
              >
                {/* Tags */}
                <div className="flex gap-2 flex-wrap" style={{ marginBottom: 16 }}>
                  <TagPill text="Sleep Science" />
                  <TagPill text="Foundations" />
                </div>

                {/* Title */}
                <h3
                  className="font-heading text-textPrimary"
                  style={{
                    fontWeight: 600,
                    fontSize: "clamp(24px, 2.5vw, 32px)",
                    lineHeight: 1.25,
                    marginBottom: 16,
                  }}
                >
                  Why 7–9 Hours Isn&apos;t Just a Suggestion - The Science of
                  Sleep Need
                </h3>

                {/* Excerpt */}
                <p
                  className="font-sans text-textSecondary"
                  style={{ fontSize: 15, lineHeight: 1.8, marginBottom: 28 }}
                >
                  Most of us treat sleep as negotiable. We cut it short during
                  the week and try to catch up on weekends. But sleep science
                  tells a different story - one where every hour matters, your
                  sleep need is uniquely yours, and there is no such thing as
                  catching up. Here is what the research actually says.
                </p>

                {/* Meta row */}
                <div
                  className="flex items-center flex-wrap"
                  style={{ gap: 12, marginBottom: 28 }}
                >
                  {/* Avatar */}
                  <div
                    className="font-heading flex items-center justify-center flex-shrink-0"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #C084FC, #A78BFA)",
                      fontSize: 12,
                      fontWeight: 700,
                      color: "#0A0B1E",
                    }}
                  >
                    ML
                  </div>
                  <span className="font-sans" style={{ fontSize: 13, color: "#5B5280" }}>
                    MelloLeaf Wellness ·{" "}
                    <span style={{ color: "#5B5280" }}>March 2025</span>
                  </span>
                  {/* Dot */}
                  <div
                    style={{ width: 3, height: 3, borderRadius: "50%", background: "#5B5280" }}
                  />
                  {/* NSF badge */}
                  <span
                    className="font-sans flex items-center"
                    style={{
                      background: "rgba(192,132,252,0.06)",
                      border: "1px solid rgba(192,132,252,0.12)",
                      borderRadius: 999,
                      padding: "3px 10px",
                      fontSize: 10,
                      fontWeight: 500,
                      color: "#7C6FA0",
                      gap: 5,
                    }}
                  >
                    <BookOpen size={10} style={{ color: "#7C6FA0" }} />
                    NSF Sourced
                  </span>
                </div>

                {/* Read link */}
                <span
                  className="read-link font-heading inline-flex items-center"
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#C084FC",
                    gap: 8,
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}
                >
                  Read the full article
                  <ArrowRight size={16} style={{ color: "#C084FC" }} />
                </span>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* ── PART 3: Article Cards Grid ── */}
        <motion.div
          variants={cardContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2"
          style={{ marginTop: 24, gap: 20 }}
        >
          {articleCards.map((card) => (
            <motion.div key={card.href} variants={cardItem}>
              <Link
                href={card.href}
                className="blog-card flex flex-col h-full"
                style={{
                  background: "#0A0B1E",
                  border: "1px solid rgba(192,132,252,0.08)",
                  borderRadius: 20,
                  overflow: "hidden",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* Image area */}
                <div
                  className="relative flex items-center justify-center overflow-hidden flex-shrink-0"
                  style={{ height: 180, background: card.gradient }}
                >
                  {(card as typeof card & { image?: string }).image ? (
                    <>
                      <Image
                        src={(card as typeof card & { image?: string }).image!}
                        alt={card.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        style={{
                          objectFit: "cover",
                          objectPosition: "center",
                          filter: "saturate(0.9) brightness(0.85)",
                        }}
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "linear-gradient(to bottom, rgba(10,11,30,0.2) 0%, transparent 40%, rgba(10,11,30,0.55) 100%)",
                        }}
                      />
                    </>
                  ) : decorationMap[card.decoration]}
                  {/* Category badge */}
                  <span
                    className="absolute font-sans"
                    style={{
                      top: 16,
                      left: 16,
                      background: "rgba(192,132,252,0.15)",
                      border: "1px solid rgba(192,132,252,0.3)",
                      color: "#C084FC",
                      borderRadius: 999,
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      padding: "3px 10px",
                    }}
                  >
                    {card.category}
                  </span>
                  {/* Reading time */}
                  <span
                    className="absolute font-sans flex items-center"
                    style={{
                      bottom: 12,
                      right: 16,
                      fontSize: 10,
                      color: "#9B8EC4",
                      gap: 4,
                    }}
                  >
                    <Clock size={10} style={{ color: "#9B8EC4" }} />
                    {card.readTime}
                  </span>
                </div>

                {/* Content area */}
                <div
                  className="flex flex-col"
                  style={{ padding: 24, flex: 1 }}
                >
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5" style={{ marginBottom: 12 }}>
                    {card.tags.map((t) => (
                      <TagPill key={t} text={t} small />
                    ))}
                  </div>

                  {/* Title */}
                  <h4
                    className="font-heading text-textPrimary"
                    style={{
                      fontWeight: 600,
                      fontSize: 18,
                      lineHeight: 1.35,
                      marginBottom: 10,
                    }}
                  >
                    {card.title}
                  </h4>

                  {/* Excerpt - clamped */}
                  <p
                    className="font-sans text-textSecondary"
                    style={{
                      fontSize: 13,
                      lineHeight: 1.7,
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {card.excerpt}
                  </p>

                  {/* Footer */}
                  <div
                    className="flex items-center justify-between"
                    style={{
                      marginTop: "auto",
                      paddingTop: 20,
                      borderTop: "1px solid rgba(192,132,252,0.06)",
                    }}
                  >
                    <span
                      className="font-sans flex items-center"
                      style={{ fontSize: 11, color: "#5B5280", gap: 4 }}
                    >
                      <Clock size={11} style={{ color: "#5B5280" }} />
                      {card.readTime}
                    </span>
                    <ArrowRight
                      size={16}
                      className="blog-arrow"
                      style={{ color: "#A78BFA" }}
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* ── PART 4: Topic Tags Explorer ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          style={{ marginTop: 48 }}
        >
          <p
            className="font-sans uppercase tracking-[0.08em]"
            style={{ fontSize: 12, color: "#5B5280", marginBottom: 16 }}
          >
            Browse by topic
          </p>
          <div className="flex no-scrollbar" style={{ gap: 10, overflowX: "auto", paddingBottom: 8 }}>
            {topics.map((topic) => (
              <Link
                key={topic}
                href="/blog"
                className="topic-tag font-sans"
                style={{
                  background: "#111236",
                  border: "1px solid rgba(192,132,252,0.1)",
                  borderRadius: 999,
                  padding: "8px 18px",
                  fontSize: 13,
                  fontWeight: 500,
                  color: "#9B8EC4",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
              >
                {topic}
              </Link>
            ))}
          </div>
        </motion.div>

        {/* ── PART 5: Bottom CTA Row ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-col md:flex-row items-center justify-center"
          style={{ marginTop: 64, gap: 16 }}
        >
          <p
            className="font-heading text-textPrimary text-center md:text-left"
            style={{ fontSize: "clamp(16px, 1.5vw, 18px)", fontWeight: 500 }}
          >
            Want to go deeper on sleep science?
          </p>
          <div className="flex items-center flex-wrap justify-center" style={{ gap: 12 }}>
            <Link
              href="/blog"
              className="font-heading"
              style={{
                background: "#C084FC",
                color: "#0A0B1E",
                borderRadius: 999,
                padding: "12px 24px",
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
                transition: "background 0.25s ease",
                display: "inline-block",
              }}
            >
              Browse all articles
            </Link>
            <Link
              href="/sleep-science"
              className="ghost-cta font-heading"
              style={{
                border: "1px solid rgba(192,132,252,0.3)",
                color: "#A78BFA",
                borderRadius: 999,
                padding: "12px 24px",
                fontSize: 14,
                fontWeight: 500,
                textDecoration: "none",
                transition: "all 0.25s ease",
                display: "inline-block",
              }}
            >
              Sleep Science page →
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
