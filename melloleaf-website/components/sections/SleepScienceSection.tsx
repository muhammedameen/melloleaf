"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, BookOpen, FlaskConical } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const stages = [
  {
    bar: "#5B5280",
    nameColor: "#7C6FA0",
    name: "Light Sleep (N1 & N2)",
    desc: "Your body temperature drops, heart rate slows, and your brain begins producing sleep spindles. This is your transition into rest - Melly helps you reach this stage faster.",
    delay: 0.1,
  },
  {
    bar: "#A78BFA",
    nameColor: "#A78BFA",
    name: "Deep Sleep (N3)",
    desc: "The most physically restorative stage. Growth hormone is released, tissues repair, immune function strengthens, and your brain clears metabolic waste. This is where real recovery happens.",
    delay: 0.2,
  },
  {
    bar: "#C084FC",
    nameColor: "#C084FC",
    name: "REM Sleep",
    desc: "Rapid Eye Movement sleep is where your brain consolidates memories, processes emotions, and restores cognitive function. Dreaming occurs here. Without enough REM, your mind cannot fully reset.",
    delay: 0.3,
  },
  {
    bar: "#E879F9",
    nameColor: "#E879F9",
    name: "The Full Cycle (90 minutes)",
    desc: "Your brain cycles through all stages roughly every 90 minutes. Adults need 4–5 complete cycles - that is 7 to 9 hours - for full mental and physical restoration.",
    delay: 0.4,
  },
];

const legendPills = [
  { dot: "#5B5280", label: "Awake",      bg: "rgba(91,82,128,0.12)",    textColor: "#7C6FA0" },
  { dot: "#7C6FA0", label: "Light Sleep", bg: "rgba(124,111,160,0.12)", textColor: "#9B8EC4" },
  { dot: "#A78BFA", label: "Deep Sleep",  bg: "rgba(167,139,250,0.12)", textColor: "#A78BFA" },
  { dot: "#C084FC", label: "REM Sleep",   bg: "rgba(192,132,252,0.14)", textColor: "#C084FC" },
];

const facts = [
  {
    text: (
      <>
        Adults who sleep fewer than{" "}
        <span style={{ color: "#F5F3FF", fontWeight: 500 }}>6 hours per night</span>{" "}
        are 4 times more likely to catch a cold when exposed to a virus.
      </>
    ),
    source: "Carnegie Mellon University",
    url: "https://www.thensf.org/sleep-health-topics/",
  },
  {
    text: (
      <>
        After{" "}
        <span style={{ color: "#F5F3FF", fontWeight: 500 }}>17–19 hours without sleep</span>
        , cognitive performance is equivalent to a blood alcohol level of 0.05% - enough to impair driving.
      </>
    ),
    source: "NSF Sleep Research",
    url: "https://www.thensf.org/sleep-health-topics/",
  },
  {
    text: (
      <>
        During deep sleep, the brain&apos;s glymphatic system flushes out{" "}
        <span style={{ color: "#F5F3FF", fontWeight: 500 }}>toxic waste proteins</span>{" "}
        linked to Alzheimer&apos;s disease.
      </>
    ),
    source: "National Sleep Foundation",
    url: "https://www.thensf.org/sleep-health-topics/",
  },
  {
    text: (
      <>
        Just{" "}
        <span style={{ color: "#F5F3FF", fontWeight: 500 }}>one week of sleeping 6 hours per night</span>{" "}
        alters the activity of over 700 genes - including those linked to stress and immunity.
      </>
    ),
    source: "NSF Sleep Health Index",
    url: "https://www.thensf.org/sleep-health-index/",
  },
  {
    text: (
      <>
        People who get{" "}
        <span style={{ color: "#F5F3FF", fontWeight: 500 }}>7–9 hours of sleep</span>{" "}
        consistently perform better cognitively, live longer, and report significantly higher wellbeing.
      </>
    ),
    source: "NSF Sleep Guidelines",
    url: "https://www.thensf.org/guidelines/",
  },
  {
    text: (
      <>
        Melatonin - Melly&apos;s core ingredient - is clinically shown to{" "}
        <span style={{ color: "#F5F3FF", fontWeight: 500 }}>reduce sleep onset time</span>{" "}
        by up to 34% in healthy adults.
      </>
    ),
    source: "Sleep Health Journal",
    url: "https://www.thensf.org/sleep-health-journal/",
  },
];

// ─── Animation variants ───────────────────────────────────────────────────────

const cardContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// SVG wave path
// Stage y-centres: Awake=28, Light=68, Deep=110, REM=148
// 4 sleep cycles - progressively shallower deep sleep, longer REM
const WAVE_PATH =
  "M 60 28 L 72 28 " +
  "C 82 28, 90 68, 105 68 " +
  "C 118 68, 126 110, 140 110 " +
  "C 152 110, 160 148, 173 148 " +   // REM 1
  "C 183 148, 192 68, 208 68 " +
  "C 219 68, 226 106, 241 106 " +    // Deep 2 (shallower)
  "C 253 106, 261 148, 276 148 " +   // REM 2
  "C 286 148, 296 68, 311 68 " +
  "C 322 68, 328 98, 344 98 " +      // Deep 3 (shallower)
  "C 356 98, 364 148, 380 148 " +    // REM 3
  "C 390 148, 404 60, 422 60 " +
  "C 434 58, 442 148, 456 148 " +    // REM 4 (long morning REM)
  "C 462 80, 467 28, 470 28";

const WAVE_FILL_PATH = WAVE_PATH + " L 470 168 L 60 168 Z";

// Deep-sleep markers (darkest points each cycle)
const deepDots = [
  { cx: 140, cy: 110, color: "#A78BFA" },
  { cx: 241, cy: 106, color: "#A78BFA" },
  { cx: 344, cy: 98,  color: "#A78BFA" },
];

// REM markers (near bottom of chart each cycle)
const remDots = [
  { cx: 173, cy: 148 },
  { cx: 276, cy: 148 },
  { cx: 380, cy: 148 },
  { cx: 456, cy: 148 },
];

// ─── Source link ─────────────────────────────────────────────────────────────

function SourceLink({ label, url }: { label: string; url: string }) {
  return (
    <div
      className="flex items-center"
      style={{ gap: 6, marginTop: "auto", paddingTop: 16, borderTop: "1px solid rgba(192,132,252,0.06)" }}
    >
      <BookOpen size={11} style={{ color: "#5B5280", flexShrink: 0 }} />
      <span className="font-sans" style={{ fontSize: 11, color: "#5B5280" }}>
        Source:{" "}
        <Link
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="source-link"
          style={{ color: "#7C6FA0", borderBottom: "1px solid rgba(124,111,160,0.3)", paddingBottom: 1, textDecoration: "none", transition: "color 0.2s ease" }}
        >
          {label}
        </Link>
      </span>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function SleepScienceSection() {
  return (
    <>
      {/* Pulse animation for REM dots */}
      <style>{`
        @keyframes remPulse {
          0%, 100% { r: 8; opacity: 0.3; }
          50% { r: 12; opacity: 0.6; }
        }
        .rem-ring { animation: remPulse 2.4s ease-in-out infinite; }
        .rem-ring-1 { animation-delay: 0s; }
        .rem-ring-2 { animation-delay: 0.8s; }
        .rem-ring-3 { animation-delay: 1.6s; }
        .source-link:hover { color: #C084FC !important; }
        .fact-card { transition: all 0.3s ease; }
        .fact-card:hover { border-color: rgba(192,132,252,0.25) !important; background: #161840 !important; transform: translateY(-4px); }
        .nsf-btn { transition: all 0.25s ease; }
        .nsf-btn:hover { border-color: #C084FC !important; color: #F5F3FF !important; background: rgba(192,132,252,0.08) !important; }
      `}</style>

      <section
        className="relative w-full"
        id="sleep-science"
        style={{ backgroundColor: "#0A0B1E", borderTop: "1px solid rgba(192,132,252,0.06)" }}
      >
        <div
          className="mx-auto px-6 md:px-12"
          style={{
            maxWidth: 1200,
            paddingTop: "clamp(80px,10vw,120px)",
            paddingBottom: "clamp(80px,10vw,120px)",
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
            <span className="font-sans uppercase tracking-[0.12em]" style={{ fontSize: 11, color: "#A78BFA" }}>
              ✦ Sleep Science
            </span>
            <h2
              className="font-heading mt-5 text-textPrimary"
              style={{ fontWeight: 600, fontSize: "clamp(34px,4.5vw,52px)", lineHeight: 1.15 }}
            >
              Sleep isn&apos;t downtime.
              <br />
              It&apos;s when your body does
              <br />
              <span style={{ color: "#C084FC" }}>its most important work.</span>
            </h2>
            <p
              className="font-sans mx-auto mt-5 text-textSecondary"
              style={{ fontSize: "clamp(16px,1.5vw,18px)", maxWidth: 560, lineHeight: 1.75 }}
            >
              Modern science has made one thing abundantly clear - sleep is not
              passive. Every hour of quality rest triggers a cascade of biological
              processes that determine how well you think, feel, heal, and age.
            </p>
          </motion.div>

          {/* ── Sleep Cycle Explainer ── */}
          <div
            className="flex flex-col md:flex-row items-center"
            style={{ marginTop: 80, gap: "clamp(40px,5vw,64px)" }}
          >
            {/* LEFT - Cycle visual */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full md:w-[55%] flex-shrink-0"
            >
              <div
                style={{
                  background: "#111236",
                  border: "1px solid rgba(192,132,252,0.1)",
                  borderRadius: 24,
                  padding: 36,
                  position: "relative",
                }}
              >
                <p className="font-heading" style={{ fontWeight: 600, fontSize: 14, color: "#F5F3FF", marginBottom: 4 }}>
                  A typical sleep night
                </p>
                <p className="font-sans" style={{ fontSize: 12, color: "#5B5280", marginBottom: 28 }}>
                  4–5 complete cycles of 90 minutes each
                </p>

                {/* SVG chart */}
                <svg
                  width="100%"
                  height="180"
                  viewBox="0 0 500 180"
                  style={{ display: "block" }}
                >
                  <defs>
                    {/* Fill-area gradient - vertical, purple→transparent */}
                    <linearGradient id="ml-waveAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#C084FC" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* ── Coloured stage zone bands ── */}
                  {/* Awake band */}
                  <rect x="57" y="10" width="428" height="38" rx="2" fill="rgba(91,82,128,0.10)" />
                  {/* Light sleep band */}
                  <rect x="57" y="48" width="428" height="42" rx="2" fill="rgba(124,111,160,0.08)" />
                  {/* Deep sleep band */}
                  <rect x="57" y="90" width="428" height="42" rx="2" fill="rgba(167,139,250,0.10)" />
                  {/* REM band - most vivid */}
                  <rect x="57" y="132" width="428" height="38" rx="2" fill="rgba(192,132,252,0.13)" />

                  {/* ── Subtle horizontal dividers ── */}
                  {[48, 90, 132].map((y) => (
                    <line key={y} x1="57" y1={y} x2="485" y2={y}
                      stroke="rgba(192,132,252,0.1)" strokeWidth="1" strokeDasharray="3 4" />
                  ))}

                  {/* ── Y-axis stage labels ── */}
                  <text x="6" y="33"  fontSize="9" fill="#5B5280" fontFamily="Inter,sans-serif">Awake</text>
                  <text x="9"  y="74"  fontSize="9" fill="#7C6FA0" fontFamily="Inter,sans-serif">Light</text>
                  <text x="9"  y="116" fontSize="9" fill="#A78BFA" fontFamily="Inter,sans-serif">Deep</text>
                  <text x="11" y="156" fontSize="9" fill="#C084FC" fontFamily="Inter,sans-serif">REM</text>

                  {/* ── X-axis time labels ── */}
                  {[
                    { x: 60,  label: "10pm" },
                    { x: 165, label: "12am" },
                    { x: 270, label: "2am"  },
                    { x: 375, label: "4am"  },
                    { x: 470, label: "6am"  },
                  ].map(({ x, label }) => (
                    <text key={label} x={x} y="175" fontSize="9" fill="#5B5280"
                      textAnchor="middle" fontFamily="Inter,sans-serif">
                      {label}
                    </text>
                  ))}

                  {/* ── Fill area under wave (static, no animation) ── */}
                  <path d={WAVE_FILL_PATH} fill="url(#ml-waveAreaGrad)" />

                  {/* ── Animated wave stroke ──
                      Uses solid colour, NOT url() - url() refs break
                      Framer Motion's stroke-dasharray animation.        ── */}
                  <motion.path
                    d={WAVE_PATH}
                    fill="none"
                    stroke="#C084FC"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2.2, ease: "easeInOut" }}
                  />

                  {/* ── Deep-sleep markers ── */}
                  {deepDots.map((dot, i) => (
                    <circle key={`deep-${i}`} cx={dot.cx} cy={dot.cy}
                      r="3.5" fill="#A78BFA" opacity="0.8" />
                  ))}

                  {/* ── REM markers with pulse ring ── */}
                  {remDots.map((dot, i) => (
                    <g key={`rem-${i}`}>
                      <circle
                        cx={dot.cx} cy={dot.cy} r="8"
                        fill="none" stroke="rgba(192,132,252,0.35)" strokeWidth="1"
                        className={`rem-ring rem-ring-${(i % 3) + 1}`}
                      />
                      <circle cx={dot.cx} cy={dot.cy} r="3.5" fill="#C084FC" />
                    </g>
                  ))}
                </svg>

                {/* Stage legend pills */}
                <div className="flex flex-wrap" style={{ gap: 8, marginTop: 20 }}>
                  {legendPills.map((pill) => (
                    <div
                      key={pill.label}
                      className="flex items-center font-sans"
                      style={{
                        background: pill.bg,
                        border: `1px solid ${pill.dot}33`,
                        borderRadius: 999,
                        padding: "5px 14px",
                        fontSize: 11,
                        fontWeight: 500,
                        color: pill.textColor,
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: pill.dot,
                          flexShrink: 0,
                          display: "inline-block",
                        }}
                      />
                      {pill.label}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* RIGHT - Stages content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full md:w-[45%]"
            >
              <p
                className="font-sans uppercase tracking-[0.08em]"
                style={{ fontSize: 12, fontWeight: 500, color: "#5B5280", marginBottom: 28 }}
              >
                What happens while you sleep
              </p>

              <div className="flex flex-col" style={{ gap: 20 }}>
                {stages.map((stage) => (
                  <motion.div
                    key={stage.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: stage.delay }}
                    className="flex"
                    style={{ gap: 16, alignItems: "flex-start" }}
                  >
                    {/* Colored bar */}
                    <div
                      style={{
                        width: 3,
                        borderRadius: 999,
                        background: stage.bar,
                        flexShrink: 0,
                        alignSelf: "stretch",
                        minHeight: 16,
                      }}
                    />
                    {/* Text */}
                    <div>
                      <p
                        className="font-heading"
                        style={{ fontWeight: 600, fontSize: 15, color: stage.nameColor, marginBottom: 4 }}
                      >
                        {stage.name}
                      </p>
                      <p
                        className="font-sans text-textSecondary"
                        style={{ fontSize: 13, lineHeight: 1.65 }}
                      >
                        {stage.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* NSF reference */}
              <div className="flex items-center" style={{ marginTop: 24, gap: 8 }}>
                <ExternalLink size={12} style={{ color: "#5B5280", flexShrink: 0 }} />
                <span className="font-sans" style={{ fontSize: 12, color: "#5B5280" }}>
                  Research source:{" "}
                  <Link
                    href="https://www.thensf.org/sleep-health-topics/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="source-link"
                    style={{
                      color: "#A78BFA",
                      borderBottom: "1px solid rgba(167,139,250,0.3)",
                      paddingBottom: 1,
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                  >
                    National Sleep Foundation
                  </Link>
                </span>
              </div>
            </motion.div>
          </div>

          {/* ── Lifestyle Banner ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative overflow-hidden"
            style={{
              marginTop: 80,
              borderRadius: 24,
              height: "clamp(200px, 28vw, 320px)",
              border: "1px solid rgba(192,132,252,0.1)",
              boxShadow: "0 40px 80px rgba(0,0,0,0.4)",
            }}
          >
            <Image
              src="/images/sleeping.png"
              alt="Peaceful deep sleep"
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              style={{
                objectFit: "cover",
                objectPosition: "center 35%",
                filter: "saturate(0.65) brightness(0.82) hue-rotate(10deg)",
              }}
            />
            {/* Side vignettes */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to right, rgba(10,11,30,0.55) 0%, transparent 35%, transparent 65%, rgba(10,11,30,0.55) 100%)",
              }}
            />
            {/* Top/bottom fade */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(10,11,30,0.35) 0%, transparent 28%, transparent 62%, rgba(10,11,30,0.88) 100%)",
              }}
            />
            {/* Lavender tint */}
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{ background: "rgba(167,139,250,0.05)", mixBlendMode: "overlay" }}
            />
            <div
              className="absolute bottom-6 left-0 right-0 flex items-center justify-center"
              style={{ zIndex: 5 }}
            >
              <span
                className="font-heading italic"
                style={{
                  fontSize: 13,
                  color: "rgba(245,243,255,0.45)",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                }}
              >
                This is what real rest looks like.
              </span>
            </div>
          </motion.div>

          {/* ── Science Facts Grid ── */}
          <div style={{ marginTop: 80 }}>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-heading text-textPrimary text-center"
              style={{ fontWeight: 600, fontSize: 28, marginBottom: 48 }}
            >
              What the research tells us
            </motion.h3>

            <motion.div
              variants={cardContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              style={{ gap: 20 }}
            >
              {facts.map((fact, i) => (
                <motion.div
                  key={i}
                  variants={cardItem}
                  className="fact-card flex flex-col"
                  style={{
                    background: "#111236",
                    border: "1px solid rgba(192,132,252,0.08)",
                    borderRadius: 20,
                    padding: 32,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Decorative quote mark - top-left underlay */}
                  <span
                    aria-hidden
                    className="font-heading absolute pointer-events-none select-none"
                    style={{
                      top: -4,
                      left: 20,
                      fontSize: 96,
                      fontWeight: 700,
                      color: "rgba(192,132,252,0.1)",
                      lineHeight: 1,
                    }}
                  >
                    &ldquo;
                  </span>

                  {/* Fact text - sits above the quote watermark */}
                  <p
                    className="font-sans text-textSecondary"
                    style={{ fontSize: 15, lineHeight: 1.8, marginBottom: 20, flex: 1, position: "relative", zIndex: 1 }}
                  >
                    {fact.text}
                  </p>

                  {/* Source */}
                  <SourceLink label={fact.source} url={fact.url} />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── NSF Reference Banner ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col md:flex-row items-center md:items-center md:justify-between"
            style={{
              marginTop: 80,
              background: "rgba(192,132,252,0.05)",
              border: "1px solid rgba(192,132,252,0.12)",
              borderRadius: 24,
              padding: "clamp(28px,3vw,40px) clamp(24px,4vw,48px)",
              gap: 24,
            }}
          >
            {/* Left */}
            <div className="text-center md:text-left">
              <div style={{ marginBottom: 12 }}>
                <FlaskConical size={20} style={{ color: "#C084FC" }} />
              </div>
              <h4
                className="font-heading text-textPrimary"
                style={{ fontWeight: 600, fontSize: 18, maxWidth: 480, lineHeight: 1.5 }}
              >
                All our sleep science content is sourced from the National Sleep Foundation
              </h4>
              <p
                className="font-sans text-textSecondary"
                style={{ fontSize: 13, maxWidth: 440, lineHeight: 1.6, marginTop: 8 }}
              >
                An independent nonprofit dedicated to improving health through sleep science
                for over 35 years.
              </p>
            </div>

            {/* Right */}
            <Link
              href="https://www.thensf.org"
              target="_blank"
              rel="noopener noreferrer"
              className="nsf-btn font-heading flex-shrink-0"
              style={{
                border: "1px solid rgba(192,132,252,0.3)",
                color: "#A78BFA",
                borderRadius: 999,
                padding: "12px 24px",
                fontSize: 14,
                fontWeight: 500,
                textDecoration: "none",
                display: "inline-block",
                whiteSpace: "nowrap",
              }}
            >
              Visit thensf.org →
            </Link>
          </motion.div>

        </div>
      </section>
    </>
  );
}
