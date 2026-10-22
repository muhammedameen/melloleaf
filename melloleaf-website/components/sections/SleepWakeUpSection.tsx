"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Moon, ExternalLink, Info } from "lucide-react";
import Link from "next/link";


// ─── Count-up hook ────────────────────────────────────────────────────────────

function useCountUp(target: number, duration: number, triggered: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!triggered) return;
    let start: number | null = null;
    const handle = requestAnimationFrame(function step(timestamp: number) {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(handle);
  }, [triggered, target, duration]);

  return value;
}

// ─── Source link ──────────────────────────────────────────────────────────────

function SourceLink({ text, href }: { text: string; href: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 mt-5">
      <span className="font-sans text-[11px]" style={{ color: "#5B5280" }}>
        Source:{" "}
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="source-link"
          style={{ color: "#A78BFA", textDecoration: "none", borderBottom: "1px solid rgba(167,139,250,0.3)", paddingBottom: "1px" }}
        >
          {text}
        </Link>
      </span>
      <ExternalLink size={10} style={{ color: "#5B5280", flexShrink: 0 }} />
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({
  stat,
  label,
  sourceText,
  sourceHref,
  delay,
}: {
  stat: React.ReactNode;
  label: string;
  sourceText: string;
  sourceHref: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className="relative flex flex-col rounded-2xl border border-accent/10 bg-surface overflow-hidden group transition-colors duration-300 hover:bg-surface2"
      style={{ padding: "48px 32px 32px" }}
    >
      {/* Accent top line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl bg-gradient-to-r from-accent/60 via-accent/30 to-transparent" />

      <div className="font-heading font-bold text-[52px] leading-none tracking-tight text-textPrimary">
        {stat}
      </div>
      <p className="font-heading font-bold text-[16px] text-textPrimary leading-snug mt-4">
        {label}
      </p>
      <SourceLink text={sourceText} href={sourceHref} />
    </motion.div>
  );
}

// ─── CTA Card (full-width) ────────────────────────────────────────────────────

function CtaCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: "easeOut", delay: 0.5 }}
      className="relative flex flex-col md:flex-row items-center md:items-center justify-between gap-7 rounded-2xl overflow-hidden mt-5"
      style={{
        background: "linear-gradient(135deg, rgba(192,132,252,0.15) 0%, rgba(167,139,250,0.08) 100%)",
        border: "1px solid rgba(192,132,252,0.25)",
        padding: "48px 40px",
      }}
    >
      {/* Soft glow */}
      <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-accent/15 blur-[80px] pointer-events-none" />

      {/* Left: text */}
      <div className="relative z-10 flex flex-col text-center md:text-left">
        <Moon size={28} style={{ color: "#C084FC", marginBottom: 12, flexShrink: 0 }} className="mx-auto md:mx-0" />
        <p className="font-heading text-[28px] text-textPrimary leading-snug" style={{ fontWeight: 600 }}>
          Ready to change this?
        </p>
        <p className="font-sans text-[15px] text-textSecondary leading-[1.7] max-w-[480px] mt-2.5">
          Melly was made for exactly this - to give you back the sleep you deserve.
        </p>
      </div>

      {/* Right: button */}
      <motion.a
        href="/product"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="relative z-10 flex-shrink-0 inline-flex items-center rounded-full font-heading text-background transition-colors duration-300 hover:bg-accentBright"
        style={{
          background: "#C084FC",
          color: "#0A0B1E",
          fontWeight: 600,
          fontSize: 15,
          padding: "16px 32px",
          boxShadow: "0 0 24px rgba(192,132,252,0.3)",
        }}
      >
        Meet Melly →
      </motion.a>
    </motion.div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function SleepWakeUpSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  // Count-up values
  const pct35 = useCountUp(35, 1.5, isInView);
  const pct40 = useCountUp(40, 1.5, isInView);

  // 7–9 hrs: count 7 first, then fade in "–9 hrs"
  const hrs7 = useCountUp(7, 1.0, isInView);
  const [showSuffix, setShowSuffix] = useState(false);
  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => setShowSuffix(true), 1050);
    return () => clearTimeout(timer);
  }, [isInView]);

  return (
    <section
      id="sleep-reality"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "#0A0B1E", borderTop: "1px solid rgba(192,132,252,0.06)" }}
    >
      {/* Dot grid */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, rgba(245,243,255,0.04) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center gap-4 mb-14"
        >
          <span
            className="font-sans uppercase tracking-[0.12em]"
            style={{ fontSize: 11, color: "#A78BFA" }}
          >
            ✦ The Reality
          </span>

          <h2
            className="font-heading text-textPrimary"
            style={{ fontWeight: 600, fontSize: "clamp(34px, 4.5vw, 52px)", lineHeight: 1.15 }}
          >
            Most people&apos;s sleep is{" "}
            <span className="text-accent italic font-medium">empty.</span>
          </h2>

          <p className="max-w-[520px] font-sans text-[17px] text-textSecondary leading-[1.75]">
            Hours in bed, but not real rest. Science shows most adults are running
            on broken sleep - and they don&apos;t even know it.
          </p>
        </motion.div>

        {/* ── Stats grid (2×2) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          {/* Card 1 - 1 in 3 */}
          <StatCard
            stat={
              <span>
                1 <span className="text-accent text-[36px]">in</span> 3
              </span>
            }
            label="adults don't get enough sleep on most nights"
            sourceText="National Sleep Foundation"
            sourceHref="https://www.thensf.org/sleep-health-index/"
            delay={0.1}
          />

          {/* Card 2 - 35% */}
          <StatCard
            stat={
              <span>
                {pct35}
                <span className="text-accent text-[36px]">%</span>
              </span>
            }
            label="of Indians report feeling tired most of the day"
            sourceText="NSF Sleep Health Index"
            sourceHref="https://www.thensf.org/sleep-health-index/"
            delay={0.2}
          />

          {/* Card 3 - 7–9 hrs */}
          <StatCard
            stat={
              <span className="inline-flex items-baseline gap-0">
                {hrs7}
                <span
                  className="transition-opacity duration-500"
                  style={{ opacity: showSuffix ? 1 : 0 }}
                >
                  –9
                </span>
                <span
                  className="text-accent text-[36px] transition-opacity duration-500 ml-1"
                  style={{ opacity: showSuffix ? 1 : 0 }}
                >
                  hrs
                </span>
              </span>
            }
            label="recommended sleep for adults every night"
            sourceText="NSF Sleep Guidelines"
            sourceHref="https://www.thensf.org/guidelines/"
            delay={0.3}
          />

          {/* Card 4 - 40% */}
          <StatCard
            stat={
              <span>
                {pct40}
                <span className="text-accent text-[36px]">%</span>
              </span>
            }
            label="more likely to get sick with less than 6 hours of sleep"
            sourceText="NSF Sleep & Immunity Research"
            sourceHref="https://www.thensf.org/sleep-health-topics/"
            delay={0.4}
          />
        </div>

        {/* ── Full-width CTA card ── */}
        <CtaCard />

        {/* ── Disclaimer bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 flex items-center justify-center gap-2 text-center"
        >
          <Info size={12} style={{ color: "#5B5280", flexShrink: 0 }} />
          <p
            className="font-sans leading-[1.6] max-w-[600px]"
            style={{ fontSize: 12, color: "#5B5280" }}
          >
            Statistics sourced from the{" "}
            <Link
              href="https://www.thensf.org"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#A78BFA", textDecoration: "none", borderBottom: "1px solid rgba(167,139,250,0.3)" }}
              className="hover-lavender-link"
            >
              National Sleep Foundation
            </Link>
            . For full research and sleep guidelines, visit{" "}
            <Link
              href="https://www.thensf.org/sleep-health-topics/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#A78BFA", textDecoration: "none", borderBottom: "1px solid rgba(167,139,250,0.3)" }}
              className="hover-lavender-link"
            >
              thensf.org/sleep-health-topics
            </Link>
            .
          </p>
        </motion.div>

        {/* ── Callout bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 relative rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={{
            background: "rgba(17,18,54,0.6)",
            border: "1px solid rgba(192,132,252,0.12)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            padding: "36px 40px",
          }}
        >
          {/* Decorative quote mark - inside container, properly visible */}
          <span
            aria-hidden
            className="absolute top-3 left-5 font-heading font-bold leading-none select-none pointer-events-none"
            style={{ fontSize: 80, color: "rgba(192,132,252,0.18)", lineHeight: 1 }}
          >
            &ldquo;
          </span>

          {/* Quote text with left padding to clear the decorative mark */}
          <blockquote className="relative z-10 max-w-[580px] pl-8">
            <p className="font-heading font-medium italic text-[17px] md:text-[20px] text-textPrimary leading-[1.5]">
              &ldquo;People who sleep well live longer, think clearer, and feel better - every single day.&rdquo;
            </p>
          </blockquote>

          <div className="relative z-10 flex-shrink-0 flex flex-col items-start sm:items-end gap-2">
            <span
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-sans text-[13px] font-medium text-lavender"
              style={{
                background: "rgba(167,139,250,0.1)",
                border: "1px solid rgba(167,139,250,0.2)",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-lavender/60 flex-shrink-0" />
              Backed by NSF research
            </span>
            <span className="font-sans text-[11px]" style={{ color: "#5B5280" }}>
              <Link
                href="https://www.thensf.org"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#A78BFA", textDecoration: "none", borderBottom: "1px solid rgba(167,139,250,0.3)" }}
              >
                thensf.org
              </Link>
              {" · National Sleep Foundation"}
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
