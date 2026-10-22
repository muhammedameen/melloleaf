"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, Lock, Moon, Sparkles, BadgeCheck, Info, ArrowRight } from "lucide-react";

// ─── Score range card data ─────────────────────────────────────────────────────

interface ScoreCardData {
  rangeLabel: string;
  rangeLabelColor: string;
  badgeText: string;
  badgeBg: string;
  badgeBorder: string;
  badgeColor: string;
  fillPercent: number;
  fillGradient: string;
  markerColor: string;
  description: string;
  tagIcon: React.ElementType;
  tagText: string;
  tagBg: string;
  tagBorder: string;
  tagColor: string;
  arrowColor: string;
  arrowHoverColor: string;
  arrowHref?: string;
  arrowText?: string;
  cardBorder: string;
  cardHoverBorder: string;
  honestNote?: string;
}

const scoreCards: ScoreCardData[] = [
  {
    rangeLabel: "0 - 40",
    rangeLabelColor: "rgba(255,130,130,0.9)",
    badgeText: "Needs Attention",
    badgeBg: "rgba(255,100,100,0.08)",
    badgeBorder: "rgba(255,100,100,0.2)",
    badgeColor: "rgba(255,130,130,0.9)",
    fillPercent: 35,
    fillGradient: "linear-gradient(90deg, rgba(255,80,80,0.6), rgba(255,130,130,0.9))",
    markerColor: "rgba(255,130,130,0.3)",
    description:
      "Most people in this range struggle to fall asleep, wake frequently, and feel exhausted throughout the day. Your body is asking for help - and Melly is designed exactly for this.",
    tagIcon: Moon,
    tagText: "Melly recommended nightly",
    tagBg: "rgba(255,100,100,0.08)",
    tagBorder: "rgba(255,100,100,0.15)",
    tagColor: "rgba(255,130,130,0.8)",
    arrowColor: "rgba(255,130,130,0.7)",
    arrowHoverColor: "rgba(255,130,130,1)",
    cardBorder: "rgba(255,100,100,0.1)",
    cardHoverBorder: "rgba(255,100,100,0.25)",
  },
  {
    rangeLabel: "41 - 70",
    rangeLabelColor: "rgba(245,166,35,0.95)",
    badgeText: "Room To Improve",
    badgeBg: "rgba(245,166,35,0.08)",
    badgeBorder: "rgba(245,166,35,0.2)",
    badgeColor: "rgba(245,166,35,0.95)",
    fillPercent: 62,
    fillGradient: "linear-gradient(90deg, rgba(245,140,35,0.7), rgba(245,200,35,0.95))",
    markerColor: "rgba(245,166,35,0.3)",
    description:
      "You're getting some sleep but missing the deep, restorative stages your body truly needs. Small consistent changes - like a nightly Melly ritual - make a significant measurable difference.",
    tagIcon: Sparkles,
    tagText: "Try Melly 3× per week",
    tagBg: "rgba(245,166,35,0.08)",
    tagBorder: "rgba(245,166,35,0.15)",
    tagColor: "rgba(245,166,35,0.8)",
    arrowColor: "rgba(245,166,35,0.7)",
    arrowHoverColor: "rgba(245,166,35,1)",
    cardBorder: "rgba(245,166,35,0.1)",
    cardHoverBorder: "rgba(245,166,35,0.25)",
  },
  {
    rangeLabel: "71 - 100",
    rangeLabelColor: "#C084FC",
    badgeText: "Great Sleeper",
    badgeBg: "rgba(192,132,252,0.08)",
    badgeBorder: "rgba(192,132,252,0.2)",
    badgeColor: "#C084FC",
    fillPercent: 88,
    fillGradient: "linear-gradient(90deg, #A78BFA, #C084FC, #E879F9)",
    markerColor: "rgba(192,132,252,0.3)",
    description:
      "Honestly? You are already nailing it. Great sleep is one of the best things you can do for your health - and you are doing it. Keep protecting your sleep routine and don't let busy seasons derail what you have built.",
    tagIcon: BadgeCheck,
    tagText: "You don't need Melly right now",
    tagBg: "rgba(192,132,252,0.08)",
    tagBorder: "rgba(192,132,252,0.15)",
    tagColor: "#A78BFA",
    arrowColor: "#A78BFA",
    arrowHoverColor: "#C084FC",
    arrowHref: "/blog",
    arrowText: "Read our sleep guides →",
    cardBorder: "rgba(192,132,252,0.12)",
    cardHoverBorder: "rgba(192,132,252,0.3)",
    honestNote:
      "Melly is designed for people who struggle with sleep. If that changes, we will be here.",
  },
];

// ─── Score Range Card ──────────────────────────────────────────────────────────

function ScoreRangeCard({ card }: { card: ScoreCardData }) {
  const [hovered, setHovered] = useState(false);
  const [arrowHovered, setArrowHovered] = useState(false);
  const TagIcon = card.tagIcon;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col rounded-[20px] h-full"
      style={{
        background: hovered ? "#161840" : "#111236",
        border: `1px solid ${hovered ? card.cardHoverBorder : card.cardBorder}`,
        padding: 28,
        gap: 0,
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        boxShadow: hovered ? "0 20px 48px rgba(0,0,0,0.4)" : "none",
        cursor: "default",
      }}
    >
      {/* 1. Range label + badge */}
      <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
        <span
          className="font-heading"
          style={{ fontWeight: 700, fontSize: 28, lineHeight: 1, color: card.rangeLabelColor }}
        >
          {card.rangeLabel}
        </span>
        <span
          className="font-sans uppercase tracking-[0.08em]"
          style={{
            fontSize: 11,
            fontWeight: 600,
            borderRadius: 999,
            padding: "4px 12px",
            background: card.badgeBg,
            border: `1px solid ${card.badgeBorder}`,
            color: card.badgeColor,
            whiteSpace: "nowrap",
          }}
        >
          {card.badgeText}
        </span>
      </div>

      {/* 2. Progress bar */}
      <div
        style={{
          width: "100%",
          height: 8,
          borderRadius: 999,
          background: "rgba(255,255,255,0.05)",
          position: "relative",
          overflow: "hidden",
          marginBottom: 10,
        }}
      >
        {/* Animated fill */}
        <motion.div
          initial={{ width: "0%" }}
          whileInView={{ width: `${card.fillPercent}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
          style={{
            height: "100%",
            borderRadius: 999,
            background: card.fillGradient,
            position: "absolute",
            left: 0,
            top: 0,
            overflow: "hidden",
          }}
        >
          {/* Shimmer sweep */}
          <div className="bar-shimmer" />
        </motion.div>
      </div>

      {/* 3. Range markers */}
      <div
        className="flex justify-between font-sans"
        style={{ fontSize: 10, color: card.markerColor, marginBottom: 16 }}
      >
        {["0", "25", "50", "75", "100"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      {/* 4. Description - flex:1 to push bottom row down */}
      <p
        className="font-sans text-textSecondary"
        style={{ fontSize: 13, lineHeight: 1.65, flex: 1 }}
      >
        {card.description}
      </p>

      {/* 5. Bottom row */}
      <div
        className="flex items-center justify-between"
        style={{ marginTop: 20 }}
      >
        {/* Recommendation tag */}
        <div
          className="flex items-center font-sans"
          style={{
            gap: 6,
            background: card.tagBg,
            border: `1px solid ${card.tagBorder}`,
            borderRadius: 999,
            padding: "4px 12px",
            fontSize: 11,
            fontWeight: 500,
            color: card.tagColor,
          }}
        >
          <TagIcon size={12} style={{ color: card.tagColor, flexShrink: 0 }} />
          {card.tagText}
        </div>

        {/* Arrow link */}
        <Link
          href={card.arrowHref ?? "/sleep-quiz"}
          onMouseEnter={() => setArrowHovered(true)}
          onMouseLeave={() => setArrowHovered(false)}
          className="flex items-center font-sans"
          style={{
            gap: arrowHovered ? 8 : 4,
            fontSize: 12,
            fontWeight: 500,
            color: arrowHovered ? card.arrowHoverColor : card.arrowColor,
            textDecoration: "none",
            transition: "all 0.2s ease",
            flexShrink: 0,
            marginLeft: 8,
          }}
        >
          {card.arrowText ?? "Take the quiz"}
          <ArrowRight size={14} style={{ flexShrink: 0 }} />
        </Link>
      </div>

      {/* Optional honest note (Card 3 only) */}
      {card.honestNote && (
        <div
          className="flex items-start font-sans"
          style={{ gap: 6, marginTop: 10 }}
        >
          <Info size={11} style={{ color: "#5B5280", flexShrink: 0, marginTop: 1 }} />
          <span style={{ fontSize: 11, color: "#5B5280", lineHeight: 1.55, maxWidth: 260 }}>
            {card.honestNote}
          </span>
        </div>
      )}
    </div>
  );
}

// ─── Animation variants ────────────────────────────────────────────────────────

const scoreContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const scoreItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

// ─── Static data ───────────────────────────────────────────────────────────────

const featureItems = [
  "Takes less than 2 minutes",
  "Personalised score and analysis",
  "Free - no sign up required",
];

const quizOptions = [
  { text: "Under 10 minutes", selected: false },
  { text: "10–30 minutes", selected: true },
  { text: "30–60 minutes", selected: false },
  { text: "Over an hour", selected: false },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function SleepQuizSection() {
  return (
    <section
      id="sleep-quiz"
      className="relative w-full"
      style={{
        backgroundColor: "#0A0B1E",
        borderTop: "1px solid rgba(192,132,252,0.06)",
        paddingTop: "clamp(80px, 10vw, 120px)",
        paddingBottom: "clamp(80px, 10vw, 120px)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">

        {/* ── PART 1: Main Quiz CTA Card ── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[32px]"
          style={{
            background: "#111236",
            border: "1px solid rgba(192,132,252,0.15)",
          }}
        >
          {/* Milky Way atmospheric background */}
          <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden rounded-[32px]">
            <Image
              src="/images/Milky_Way_over.jpeg"
              alt=""
              fill
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center 30%", opacity: 0.18, mixBlendMode: "screen" }}
            />
          </div>
          {/* Glow top-right */}
          <div aria-hidden className="absolute pointer-events-none" style={{ top: -60, right: -60, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(192,132,252,0.12) 0%, transparent 70%)" }} />
          {/* Glow bottom-left */}
          <div aria-hidden className="absolute pointer-events-none" style={{ bottom: -80, left: -40, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)" }} />
          {/* Grid pattern */}
          <div aria-hidden className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(192,132,252,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(192,132,252,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
          {/* Star dots */}
          {[
            { top: "15%", left: "8%" },  { top: "25%", right: "15%" },
            { top: "60%", left: "5%" },  { top: "70%", right: "8%" },
            { top: "40%", left: "45%" }, { top: "80%", left: "55%" },
            { top: "10%", left: "55%" }, { top: "85%", left: "25%" },
          ].map((pos, i) => (
            <div key={i} aria-hidden className="absolute pointer-events-none" style={{ ...pos, width: 2, height: 2, borderRadius: "50%", background: "rgba(192,132,252,0.5)" }} />
          ))}

          {/* Inner grid */}
          <div
            className="relative z-10 grid grid-cols-1 md:grid-cols-[1fr_420px]"
            style={{ padding: "clamp(48px, 6vw, 80px) clamp(28px, 6vw, 80px)", gap: "clamp(48px, 6vw, 80px)", alignItems: "center" }}
          >
            {/* LEFT: Text content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Eyebrow */}
              <div className="flex items-center" style={{ gap: 8, marginBottom: 20 }}>
                <div className="quiz-pulse-dot flex-shrink-0" style={{ width: 8, height: 8, borderRadius: "50%", background: "#C084FC", boxShadow: "0 0 8px rgba(192,132,252,0.6)" }} />
                <span className="font-sans uppercase tracking-[0.12em]" style={{ fontSize: 11, color: "#A78BFA" }}>✦ Find Out</span>
              </div>

              {/* Headline */}
              <h2 className="font-heading text-textPrimary" style={{ fontWeight: 600, fontSize: "clamp(34px, 4.5vw, 52px)", lineHeight: 1.15 }}>
                How well are you
                <br />
                <span style={{ color: "#C084FC" }}>really sleeping?</span>
              </h2>

              {/* Sub */}
              <p className="font-sans text-textSecondary" style={{ fontSize: "clamp(16px, 1.5vw, 18px)", maxWidth: 440, marginTop: 20, lineHeight: 1.75 }}>
                Answer 5 quick questions and get your personalised sleep score
                - plus specific, actionable tips tailored to exactly what your
                sleep needs most.
              </p>

              {/* Feature list */}
              <div style={{ marginTop: 32 }}>
                {featureItems.map((text, i) => (
                  <motion.div
                    key={text}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                    className="flex items-center"
                    style={{ gap: 10, marginBottom: 12 }}
                  >
                    <div className="flex items-center justify-center flex-shrink-0" style={{ width: 22, height: 22, borderRadius: "50%", background: "rgba(192,132,252,0.12)" }}>
                      <Check size={11} style={{ color: "#C084FC" }} />
                    </div>
                    <span className="font-sans text-textSecondary" style={{ fontSize: 14 }}>{text}</span>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <div style={{ marginTop: 40 }}>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
                  <Link href="/sleep-quiz" className="font-heading inline-block" style={{ background: "#C084FC", color: "#0A0B1E", fontWeight: 700, fontSize: 17, borderRadius: 999, padding: "20px 40px", textDecoration: "none", boxShadow: "0 0 40px rgba(192,132,252,0.4)", transition: "all 0.25s ease", display: "inline-block" }}>
                    Take the Sleep Quiz →
                  </Link>
                </motion.div>
                <div className="flex items-center" style={{ gap: 8, marginTop: 14 }}>
                  <Lock size={12} style={{ color: "#5B5280" }} />
                  <span className="font-sans" style={{ fontSize: 12, color: "#5B5280" }}>Private and completely free</span>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Quiz preview mock */}
            <motion.div
              initial={{ opacity: 0, x: 30, rotateY: 5 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              style={{ perspective: 1000 }}
            >
              <div className="overflow-hidden rounded-[24px]" style={{ background: "#0A0B1E", border: "1px solid rgba(192,132,252,0.15)", boxShadow: "0 32px 80px rgba(0,0,0,0.5)" }}>
                {/* Header */}
                <div className="flex items-center justify-between" style={{ background: "#111236", borderBottom: "1px solid rgba(192,132,252,0.08)", padding: "20px 24px" }}>
                  <div>
                    <p className="font-sans text-textSecondary" style={{ fontSize: 12, fontWeight: 500 }}>Question 2 of 5</p>
                    <div style={{ width: 160, height: 4, background: "rgba(192,132,252,0.1)", borderRadius: 999, marginTop: 8, overflow: "hidden" }}>
                      <div style={{ width: "40%", height: "100%", background: "linear-gradient(90deg, #A78BFA, #C084FC)", borderRadius: 999 }} />
                    </div>
                  </div>
                  <span className="font-sans" style={{ background: "rgba(192,132,252,0.08)", border: "1px solid rgba(192,132,252,0.15)", color: "#A78BFA", borderRadius: 999, fontSize: 11, fontWeight: 500, padding: "4px 12px" }}>Sleep Score</span>
                </div>

                {/* Body */}
                <div style={{ padding: "28px 24px" }}>
                  <p className="font-heading text-textPrimary" style={{ fontWeight: 600, fontSize: 17, lineHeight: 1.4, marginBottom: 24 }}>
                    How long does it usually take you to fall asleep?
                  </p>
                  {quizOptions.map(({ text, selected }) => (
                    <div key={text} className="flex items-center rounded-[12px]" style={{ background: selected ? "rgba(192,132,252,0.08)" : "#111236", border: `1px solid ${selected ? "rgba(192,132,252,0.4)" : "rgba(192,132,252,0.08)"}`, padding: "14px 18px", marginBottom: 10, gap: 12, cursor: "pointer", transition: "all 0.2s ease" }}>
                      <div className="relative flex items-center justify-center flex-shrink-0" style={{ width: 18, height: 18, borderRadius: "50%", border: `1.5px solid ${selected ? "#C084FC" : "rgba(192,132,252,0.25)"}`, background: selected ? "#C084FC" : "transparent" }}>
                        {selected && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#0A0B1E" }} />}
                      </div>
                      <span className="font-sans" style={{ fontSize: 14, color: selected ? "#F5F3FF" : "#9B8EC4" }}>{text}</span>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between" style={{ padding: "16px 24px", borderTop: "1px solid rgba(192,132,252,0.06)" }}>
                  <button className="font-sans" style={{ fontSize: 13, color: "#5B5280", background: "transparent", border: "none", cursor: "pointer", padding: 0 }}>← Back</button>
                  <button className="font-heading" style={{ background: "#C084FC", color: "#0A0B1E", fontWeight: 600, fontSize: 13, borderRadius: 999, padding: "8px 20px", border: "none", cursor: "pointer" }}>Next →</button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ── PART 2: Score Range Cards ── */}
        <motion.div
          variants={scoreContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 items-stretch"
          style={{ marginTop: 24, gap: 16 }}
        >
          {scoreCards.map((card) => (
            <motion.div
              key={card.rangeLabel}
              variants={scoreItem}
              className="flex flex-col h-full"
            >
              <ScoreRangeCard card={card} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
