"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Moon, Waves, Sunrise, X, Check, ArrowRight } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const steps = [
  {
    number: "Step 01",
    Icon: Moon,
    timeBadge: "8:30 PM",
    title: "Pop a Melly",
    description:
      "Take 1–2 Melly gummies around 30 minutes before you want to fall asleep. No water needed. No complicated prep. Just one delicious gummy to start your wind-down ritual.",
    tag: "30 min before bed",
    iconDelay: 0.2,
    cardDelay: 0.1,
  },
  {
    number: "Step 02",
    Icon: Waves,
    timeBadge: "9:00 PM",
    title: "Let go",
    description:
      "The natural ingredients gently work with your body's own rhythms. Your mind quiets. Your muscles relax. You stop thinking about tomorrow. Sleep comes naturally - exactly as it should.",
    tag: "Falls asleep faster",
    iconDelay: 0.35,
    cardDelay: 0.3,
  },
  {
    number: "Step 03",
    Icon: Sunrise,
    timeBadge: "6:00 AM",
    title: "Wake up refreshed",
    description:
      "No alarm-induced fog. No groggy hour-long struggle. You wake up feeling like a fully charged version of yourself - clear, rested, and genuinely ready for the day.",
    tag: "Zero grogginess",
    iconDelay: 0.5,
    cardDelay: 0.5,
  },
];

const beforeItems = [
  "Lying awake, mind racing at midnight",
  "Waking up 2–3 times every night",
  "Dragging yourself through the morning",
  "Relying on coffee to feel human",
];

const afterItems = [
  "Asleep within 20 minutes, naturally",
  "Sleeping straight through the night",
  "Waking up clear, fresh, and energised",
  "Feeling like your best self, every day",
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative w-full"
      style={{
        backgroundColor: "#0F1128",
        borderTop: "1px solid rgba(192,132,252,0.06)",
      }}
    >
      <div
        className="mx-auto px-6 md:px-12"
        style={{
          maxWidth: 1200,
          paddingTop: "clamp(80px, 10vw, 120px)",
          paddingBottom: "clamp(80px, 10vw, 120px)",
        }}
      >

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
            ✦ The Ritual
          </span>

          <h2
            className="font-heading mt-5 text-textPrimary"
            style={{
              fontWeight: 600,
              fontSize: "clamp(34px, 4.5vw, 52px)",
              lineHeight: 1.15,
            }}
          >
            Three steps to the sleep
            <br />
            <span style={{ color: "#C084FC" }}>you have been missing.</span>
          </h2>

          <p
            className="font-sans mx-auto mt-5 text-textSecondary"
            style={{
              fontSize: "clamp(16px, 1.5vw, 18px)",
              maxWidth: 520,
              lineHeight: 1.75,
            }}
          >
            No complicated routines. No prescriptions. No dependency. Just one
            small gummy and the best sleep of your life waiting on the other
            side.
          </p>
        </motion.div>

        {/* ── Three Steps ── */}
        <div
          className="relative grid grid-cols-1 md:grid-cols-3 mt-20"
          style={{ gap: 32 }}
        >
          {/* Connector line - desktop only */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            aria-hidden
            className="absolute hidden md:block pointer-events-none"
            style={{
              top: 44 + 20 + 11, // center of 88px icon (44px) + step-number (20px text+margin)
              left: "calc(16.67% + 44px)",
              right: "calc(16.67% + 44px)",
              height: 1,
              borderTop: "1px dashed rgba(192,132,252,0.2)",
              transformOrigin: "left center",
              zIndex: 0,
            }}
          />

          {steps.map((step) => {
            const { Icon } = step;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: step.cardDelay }}
                className="relative flex flex-col items-center text-center"
                style={{ zIndex: 1, padding: "0 24px" }}
              >
                {/* Step number pill */}
                <span
                  className="font-sans uppercase tracking-[0.1em]"
                  style={{
                    fontSize: 11,
                    color: "#5B5280",
                    fontWeight: 500,
                    marginBottom: 20,
                    display: "block",
                  }}
                >
                  {step.number}
                </span>

                {/* Icon circle wrapper (for hover group) */}
                <div className="group relative" style={{ marginBottom: 28 }}>
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: step.iconDelay }}
                    className="icon-circle"
                    style={{
                      width: 88,
                      height: 88,
                      borderRadius: "50%",
                      background: "#111236",
                      border: "1px solid rgba(192,132,252,0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <Icon
                      size={32}
                      style={{ color: "#C084FC", transition: "transform 0.3s ease" }}
                      className="icon-inner"
                    />
                  </motion.div>

                  {/* Time badge */}
                  <span
                    className="font-heading absolute"
                    style={{
                      bottom: -10,
                      right: -10,
                      background: "#C084FC",
                      color: "#0A0B1E",
                      fontWeight: 700,
                      fontSize: 11,
                      padding: "4px 10px",
                      borderRadius: 999,
                      whiteSpace: "nowrap",
                      boxShadow: "0 0 12px rgba(192,132,252,0.4)",
                      zIndex: 2,
                    }}
                  >
                    {step.timeBadge}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="font-heading text-textPrimary"
                  style={{ fontWeight: 600, fontSize: 24, lineHeight: 1.2, marginBottom: 12 }}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p
                  className="font-sans text-textSecondary"
                  style={{ fontSize: 15, lineHeight: 1.75, maxWidth: 280, margin: "0 auto" }}
                >
                  {step.description}
                </p>

                {/* Detail tag */}
                <span
                  className="font-sans inline-block"
                  style={{
                    marginTop: 20,
                    background: "rgba(192,132,252,0.06)",
                    border: "1px solid rgba(192,132,252,0.12)",
                    borderRadius: 999,
                    padding: "5px 14px",
                    fontSize: 11,
                    fontWeight: 500,
                    color: "#7C6FA0",
                  }}
                >
                  {step.tag}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* ── Lifestyle Image ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative overflow-hidden"
          style={{
            marginTop: 64,
            borderRadius: 24,
            height: "clamp(220px, 30vw, 360px)",
            border: "1px solid rgba(192,132,252,0.1)",
            boxShadow: "0 40px 80px rgba(0,0,0,0.4)",
          }}
        >
          <Image
            src="/images/melly_in_hand.jpeg"
            alt="Melly natural sleep gummies on a bedside table"
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            style={{
              objectFit: "cover",
              objectPosition: "center 40%",
              filter: "saturate(0.85) brightness(0.88)",
            }}
          />
          {/* Dark vignette */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(15,17,40,0.2) 0%, transparent 30%, transparent 55%, rgba(15,17,40,0.82) 100%)",
            }}
          />
          {/* Caption row */}
          <div
            className="absolute bottom-0 left-0 right-0 flex items-center justify-between"
            style={{ padding: "20px 28px", zIndex: 5 }}
          >
            <span
              className="font-heading italic"
              style={{ fontSize: 14, color: "rgba(245,243,255,0.55)", fontWeight: 500 }}
            >
              Your new bedtime ritual.
            </span>
            <span
              className="font-heading"
              style={{
                fontSize: 12,
                color: "#C084FC",
                fontWeight: 600,
                background: "rgba(17,18,54,0.85)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                border: "1px solid rgba(192,132,252,0.2)",
                borderRadius: 999,
                padding: "5px 14px",
                whiteSpace: "nowrap",
              }}
            >
              30 min before bed
            </span>
          </div>
        </motion.div>

        {/* ── Before / After strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="before-after-strip overflow-hidden"
          style={{
            marginTop: 80,
            border: "1px solid rgba(192,132,252,0.14)",
            borderRadius: 28,
          }}
        >
          {/* Responsive inner: desktop 3-col, mobile stacked */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_72px_1fr]">

            {/* LEFT - Before */}
            <div
              className="before-side"
              style={{
                padding: "clamp(32px,4vw,48px)",
                background: "rgba(239,68,68,0.05)",
                borderRight: "1px solid rgba(239,68,68,0.1)",
              }}
            >
              {/* Label */}
              <div className="flex items-center gap-2 mb-6">
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "rgba(252,100,100,0.7)",
                    flexShrink: 0,
                  }}
                />
                <p
                  className="font-sans uppercase tracking-[0.12em]"
                  style={{ fontSize: 11, fontWeight: 500, color: "rgba(252,120,120,0.75)" }}
                >
                  Before Melly
                </p>
              </div>

              <div className="flex flex-col" style={{ gap: 0 }}>
                {beforeItems.map((text, i) => (
                  <motion.div
                    key={text}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 * (i + 1) }}
                    className="flex items-center"
                    style={{ gap: 12, marginBottom: i < beforeItems.length - 1 ? 16 : 0 }}
                  >
                    <div
                      className="flex items-center justify-center flex-shrink-0"
                      style={{
                        width: 28,
                        height: 28,
                        background: "rgba(239,68,68,0.12)",
                        borderRadius: 8,
                        border: "1px solid rgba(239,68,68,0.15)",
                      }}
                    >
                      <X size={13} style={{ color: "rgba(252,100,100,0.85)" }} />
                    </div>
                    <span
                      className="font-sans"
                      style={{ fontSize: 15, color: "#A89CB8", lineHeight: 1.5 }}
                    >
                      {text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CENTER - Arrow divider */}
            <div
              className="flex items-center justify-center"
              style={{ background: "#0D0E22" }}
            >
              {/* Desktop: centered arrow circle */}
              <div className="hidden md:flex items-center justify-center w-full h-full">
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "#181A40",
                    border: "1px solid rgba(192,132,252,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 0 20px rgba(192,132,252,0.1)",
                  }}
                >
                  <ArrowRight size={17} style={{ color: "#C084FC" }} />
                </div>
              </div>

              {/* Mobile: full-width row - line · arrow · line */}
              <div
                className="md:hidden flex items-center w-full"
                style={{ padding: "24px 32px", gap: 16 }}
              >
                <div
                  className="flex-1"
                  style={{ height: 1, background: "rgba(192,132,252,0.15)" }}
                />
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "#181A40",
                    border: "1px solid rgba(192,132,252,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    boxShadow: "0 0 20px rgba(192,132,252,0.1)",
                  }}
                >
                  <ArrowRight
                    size={17}
                    style={{ color: "#C084FC", transform: "rotate(90deg)" }}
                  />
                </div>
                <div
                  className="flex-1"
                  style={{ height: 1, background: "rgba(192,132,252,0.15)" }}
                />
              </div>
            </div>

            {/* RIGHT - After */}
            <div
              className="after-side"
              style={{
                padding: "clamp(32px,4vw,48px)",
                background: "rgba(192,132,252,0.07)",
                borderLeft: "1px solid rgba(192,132,252,0.14)",
              }}
            >
              {/* Label */}
              <div className="flex items-center gap-2 mb-6">
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#C084FC",
                    flexShrink: 0,
                  }}
                />
                <p
                  className="font-sans uppercase tracking-[0.12em]"
                  style={{ fontSize: 11, fontWeight: 500, color: "#C084FC" }}
                >
                  After Melly
                </p>
              </div>
              <div className="flex flex-col" style={{ gap: 0 }}>
                {afterItems.map((text, i) => (
                  <motion.div
                    key={text}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + 0.1 * i }}
                    className="flex items-center"
                    style={{ gap: 12, marginBottom: i < afterItems.length - 1 ? 16 : 0 }}
                  >
                    <div
                      className="flex items-center justify-center flex-shrink-0"
                      style={{
                        width: 28,
                        height: 28,
                        background: "rgba(192,132,252,0.15)",
                        borderRadius: 8,
                        border: "1px solid rgba(192,132,252,0.2)",
                      }}
                    >
                      <Check size={13} style={{ color: "#C084FC" }} />
                    </div>
                    <span
                      className="font-sans"
                      style={{ fontSize: 15, color: "#EDE9FF", lineHeight: 1.5 }}
                    >
                      {text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col items-center text-center"
          style={{ marginTop: 64 }}
        >
          <p
            className="font-heading text-textPrimary"
            style={{
              fontWeight: 600,
              fontSize: "clamp(22px, 2.5vw, 28px)",
              lineHeight: 1.3,
            }}
          >
            Your first great night starts tonight.
          </p>
          <p
            className="font-heading"
            style={{
              fontWeight: 400,
              fontStyle: "italic",
              fontSize: "clamp(17px, 2vw, 20px)",
              color: "#A78BFA",
              marginTop: 8,
            }}
          >
            Pop your first Melly before bed.
          </p>

          <div
            className="flex flex-wrap items-center justify-center"
            style={{ marginTop: 32, gap: 16 }}
          >
            <motion.a
              href="/product"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="font-heading"
              style={{
                background: "#C084FC",
                color: "#0A0B1E",
                fontWeight: 600,
                fontSize: 15,
                borderRadius: 999,
                padding: "16px 40px",
                boxShadow: "0 0 32px rgba(192,132,252,0.3)",
                textDecoration: "none",
                display: "inline-block",
                transition: "background 0.25s ease",
              }}
            >
              Shop Melly
            </motion.a>

            <motion.a
              href="/ingredients"
              whileHover={{ scale: 1.01 }}
              className="ghost-cta font-heading"
              style={{
                border: "1px solid rgba(192,132,252,0.3)",
                color: "#A78BFA",
                borderRadius: 999,
                padding: "16px 32px",
                fontSize: 15,
                fontWeight: 500,
                transition: "all 0.25s ease",
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              Learn about the ingredients →
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
