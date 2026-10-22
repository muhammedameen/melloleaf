"use client";

import { motion, type Variants } from "framer-motion";
import { CloudRain, Brain, Shield, Activity, Heart, Sparkles } from "lucide-react";

// ─── Animation variants ───────────────────────────────────────────────────────

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// ─── Card data ────────────────────────────────────────────────────────────────

const cards = [
  {
    icon: CloudRain,
    title: "Your Mood",
    body: "Sleep loss floods your body with cortisol and raises irritability to a breaking point. Just one bad night makes you more anxious, reactive, and emotionally overwhelmed - before your day even starts.",
    tag: "Emotional wellbeing",
    num: "01",
  },
  {
    icon: Brain,
    title: "Your Focus",
    body: "Even mild sleep deprivation impairs your cognitive performance to the equivalent of being legally drunk. Your brain simply cannot process, decide, or create at full capacity without rest.",
    tag: "Cognitive performance",
    num: "02",
  },
  {
    icon: Shield,
    title: "Your Immunity",
    body: "While you sleep, your immune system produces cytokines - proteins that fight infection and inflammation. Less sleep means fewer defenses, slower recovery, and a body that can't protect itself.",
    tag: "Physical health",
    num: "03",
  },
  {
    icon: Activity,
    title: "Your Weight",
    body: "Poor sleep disrupts ghrelin and leptin - the hormones that control hunger and fullness. The result: you crave more, feel less satisfied, and your body holds onto fat more aggressively. It's a cycle that's very hard to break.",
    tag: "Metabolism",
    num: "04",
  },
  {
    icon: Heart,
    title: "Your Heart",
    body: "Chronic sleep deprivation is directly linked to higher risks of hypertension, heart disease, and metabolic disorders. Your cardiovascular system repairs itself during deep sleep - skip it consistently, and it shows.",
    tag: "Cardiovascular health",
    num: "05",
  },
  {
    icon: Sparkles,
    title: "Your Aging",
    body: "Deep sleep triggers the release of growth hormone responsible for cellular repair, tissue regeneration, and skin renewal. Consistently poor sleep accelerates aging at a cellular level - your body and face both show it.",
    tag: "Longevity",
    num: "06",
  },
];

// ─── Impact Card ──────────────────────────────────────────────────────────────

function ImpactCard({
  icon: Icon,
  title,
  body,
  tag,
  num,
}: {
  icon: React.ElementType;
  title: string;
  body: string;
  tag: string;
  num: string;
}) {
  return (
    <motion.div
      variants={cardVariants}
      className="impact-card relative flex flex-col overflow-hidden rounded-[20px] cursor-default"
      style={{
        background: "#0A0B1E",
        border: "1px solid rgba(192,132,252,0.08)",
        padding: 36,
        transition: "all 0.35s ease",
      }}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
    >
      {/* Background number */}
      <span
        aria-hidden
        className="absolute pointer-events-none select-none font-heading font-bold"
        style={{
          bottom: -8,
          right: 16,
          fontSize: 96,
          lineHeight: 1,
          color: "rgba(192,132,252,0.06)",
        }}
      >
        {num}
      </span>

      {/* Icon container */}
      <div
        className="impact-icon relative z-10 mb-5 flex items-center justify-center rounded-xl"
        style={{
          width: 48,
          height: 48,
          background: "rgba(192,132,252,0.1)",
          transition: "background 0.3s ease, transform 0.3s ease",
          flexShrink: 0,
        }}
      >
        <Icon size={22} style={{ color: "#C084FC" }} />
      </div>

      {/* Title */}
      <h3
        className="relative z-10 font-heading text-textPrimary mb-3"
        style={{ fontWeight: 600, fontSize: 20 }}
      >
        {title}
      </h3>

      {/* Body */}
      <p
        className="relative z-10 font-sans text-textSecondary flex-1"
        style={{ fontSize: 14, lineHeight: 1.75 }}
      >
        {body}
      </p>

      {/* Bottom tag */}
      <div className="relative z-10 mt-6">
        <span
          className="inline-block font-sans"
          style={{
            background: "rgba(192,132,252,0.06)",
            border: "1px solid rgba(192,132,252,0.12)",
            borderRadius: 999,
            padding: "4px 12px",
            fontSize: 11,
            fontWeight: 500,
            color: "#7C6FA0",
          }}
        >
          {tag}
        </span>
      </div>
    </motion.div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function CostOfBadSleepSection() {
  return (
    <section
      id="sleep-cost"
      className="relative w-full"
      style={{
        backgroundColor: "#0F1128",
        borderTop: "1px solid rgba(192,132,252,0.06)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <span
            className="font-sans uppercase tracking-[0.12em]"
            style={{ fontSize: 11, color: "#A78BFA" }}
          >
            ✦ The Hidden Cost
          </span>

          <h2
            className="font-heading mt-5 text-textPrimary"
            style={{ fontWeight: 600, fontSize: "clamp(34px, 4.5vw, 52px)", lineHeight: 1.15 }}
          >
            Poor sleep doesn&apos;t just
            <br />
            make you tired. It quietly
            <br />
            affects{" "}
            <span style={{ color: "#C084FC" }}>everything.</span>
          </h2>

          <p
            className="font-sans mx-auto mt-5 text-textSecondary"
            style={{ fontSize: "clamp(16px, 1.5vw, 18px)", maxWidth: 560, lineHeight: 1.75 }}
          >
            Every system in your body depends on sleep to function. When you
            cut it short, the effects ripple through your entire life - often
            without you even realising it.
          </p>
        </motion.div>

        {/* ── Cards grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          style={{ marginTop: 72 }}
        >
          {cards.map((card) => (
            <ImpactCard key={card.num} {...card} />
          ))}
        </motion.div>

        {/* ── Transition bridge ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-20 flex flex-col items-center mx-auto"
          style={{ maxWidth: 640 }}
        >
          {/* Decorative divider */}
          <div className="flex items-center gap-3">
            <div style={{ width: 60, height: 1, background: "rgba(192,132,252,0.3)" }} />
            <span className="select-none font-sans" style={{ color: "#A78BFA", fontSize: 16 }}>✦</span>
            <div style={{ width: 60, height: 1, background: "rgba(192,132,252,0.3)" }} />
          </div>

          {/* Bridge text */}
          <p
            className="font-heading mt-8 text-center text-textPrimary"
            style={{ fontWeight: 500, fontStyle: "italic", fontSize: 22, lineHeight: 1.6 }}
          >
            The good news? Every single one of these effects is reversible.
            <br />
            <span style={{ color: "#C084FC" }}>Better sleep starts tonight.</span>
          </p>

          {/* Ghost CTA */}
          <motion.a
            href="/product"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="ghost-cta font-heading mt-7 inline-block"
            style={{
              border: "1px solid rgba(192,132,252,0.35)",
              color: "#A78BFA",
              borderRadius: 999,
              padding: "12px 32px",
              fontSize: 15,
              fontWeight: 500,
              transition: "all 0.25s ease",
              textDecoration: "none",
            }}
          >
            See how Melly helps →
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}
