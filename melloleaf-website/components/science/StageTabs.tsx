"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ── SVG Wave Visuals ──────────────────────────────────────────────────────────

function WaveN1N2() {
  return (
    <svg viewBox="0 0 240 100" fill="none" width="100%" aria-hidden="true">
      <path
        d="M0,30 C15,22 45,22 60,30 C75,38 105,38 120,30 C135,22 165,22 180,30 C195,38 225,38 240,30"
        stroke="#5B5280" strokeWidth="1.5" opacity="0.8"
      />
      <path
        d="M0,50 C15,42 45,42 60,50 C75,58 105,58 120,50 C135,42 165,42 180,50 C195,58 225,58 240,50"
        stroke="#5B5280" strokeWidth="1.5" opacity="0.55"
      />
      <path
        d="M0,70 C15,62 45,62 60,70 C75,78 105,78 120,70 C135,62 165,62 180,70 C195,78 225,78 240,70"
        stroke="#5B5280" strokeWidth="1.5" opacity="0.35"
      />
    </svg>
  );
}

function WaveN3() {
  return (
    <svg viewBox="0 0 240 120" fill="none" width="100%" aria-hidden="true">
      <path
        d="M0,60 C40,8 80,112 120,60 C160,8 200,112 240,60"
        stroke="#A78BFA" strokeWidth="2.5" opacity="0.7"
      />
      <path
        d="M0,60 C40,22 80,98 120,60 C160,22 200,98 240,60"
        stroke="#A78BFA" strokeWidth="1.5" opacity="0.35"
      />
      <path
        d="M0,60 C40,36 80,84 120,60 C160,36 200,84 240,60"
        stroke="#A78BFA" strokeWidth="1" opacity="0.2"
      />
    </svg>
  );
}

function WaveREM() {
  return (
    <svg viewBox="0 0 240 100" fill="none" width="100%" aria-hidden="true">
      <path
        d="M0,50 C5,32 10,68 15,50 C20,32 25,14 30,50 C35,66 40,46 45,50 C50,54 55,34 60,50 C65,68 70,38 75,50 C80,62 85,30 90,50 C95,70 100,50 105,50 C110,50 115,22 120,50 C125,68 130,42 135,50 C140,58 145,28 150,50 C155,72 160,48 165,50 C170,52 175,32 180,50 C185,68 190,42 195,50 C200,58 205,28 210,50 C215,72 220,50 225,50 C230,50 235,30 240,50"
        stroke="#C084FC" strokeWidth="1.5" opacity="0.8"
      />
      <g opacity="0.5">
        <line x1="56" y1="78" x2="76" y2="78" stroke="#C084FC" strokeWidth="1.5" />
        <line x1="88" y1="78" x2="108" y2="78" stroke="#C084FC" strokeWidth="1.5" />
        <line x1="120" y1="78" x2="140" y2="78" stroke="#C084FC" strokeWidth="1.5" />
        <line x1="152" y1="78" x2="172" y2="78" stroke="#C084FC" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

function WaveFullCycle() {
  return (
    <svg viewBox="0 0 400 140" fill="none" width="100%" aria-hidden="true">
      {/* Baseline */}
      <line x1="0" y1="70" x2="400" y2="70" stroke="rgba(192,132,252,0.1)" strokeWidth="1" strokeDasharray="4,4" />
      {/* N1/N2 */}
      <path d="M10,70 C22,62 34,78 46,70 C58,62 70,78 82,70 C94,62 106,78 118,70"
        stroke="#5B5280" strokeWidth="1.5" opacity="0.7" />
      {/* N3 */}
      <path d="M118,70 C138,18 178,122 198,70"
        stroke="#A78BFA" strokeWidth="2.5" opacity="0.8" />
      {/* Back to N2 */}
      <path d="M198,70 C210,62 222,78 234,70"
        stroke="#5B5280" strokeWidth="1.5" opacity="0.7" />
      {/* REM 1 */}
      <path d="M234,70 C239,52 244,88 249,70 C254,52 259,34 264,70 C269,86 274,58 279,70 C284,82 289,46 294,70 C299,88 304,64 309,70"
        stroke="#C084FC" strokeWidth="1.5" opacity="0.8" />
      {/* N2 again */}
      <path d="M309,70 C319,62 329,78 339,70"
        stroke="#5B5280" strokeWidth="1.5" opacity="0.6" />
      {/* REM 2 (longer) */}
      <path d="M339,70 C344,52 349,88 354,70 C359,52 364,32 369,70 C374,88 379,58 384,70 C389,82 394,46 399,70"
        stroke="#E879F9" strokeWidth="1.5" opacity="0.8" />

      {/* Stage labels */}
      <text x="64" y="110" fill="#5B5280" fontSize="9" textAnchor="middle" fontFamily="system-ui, sans-serif">N1/N2</text>
      <text x="158" y="132" fill="#A78BFA" fontSize="9" textAnchor="middle" fontFamily="system-ui, sans-serif">N3</text>
      <text x="216" y="110" fill="#5B5280" fontSize="9" textAnchor="middle" fontFamily="system-ui, sans-serif">N2</text>
      <text x="271" y="110" fill="#C084FC" fontSize="9" textAnchor="middle" fontFamily="system-ui, sans-serif">REM</text>
      <text x="324" y="110" fill="#5B5280" fontSize="9" textAnchor="middle" fontFamily="system-ui, sans-serif">N2</text>
      <text x="369" y="110" fill="#E879F9" fontSize="9" textAnchor="middle" fontFamily="system-ui, sans-serif">REM</text>

      {/* 90 min bracket */}
      <line x1="10" y1="24" x2="399" y2="24" stroke="rgba(192,132,252,0.2)" strokeWidth="0.5" />
      <line x1="10" y1="20" x2="10" y2="28" stroke="rgba(192,132,252,0.3)" strokeWidth="1" />
      <line x1="399" y1="20" x2="399" y2="28" stroke="rgba(192,132,252,0.3)" strokeWidth="1" />
      <text x="204" y="18" fill="rgba(192,132,252,0.5)" fontSize="9" textAnchor="middle" fontFamily="system-ui, sans-serif">~90 minutes per cycle</text>
    </svg>
  );
}

// ── Stage data ────────────────────────────────────────────────────────────────

interface Stage {
  tab: string;
  dotColor: string;
  badge: { text: string; bg: string; border: string; color: string };
  heading: string;
  description: string;
  whatHappens: string[];
  melly: string;
  waveBorder: string;
  waveLabel: string;
  waveLabelColor: string;
  Visual: React.ComponentType;
}

const STAGES: Stage[] = [
  {
    tab: "Light Sleep (N1 & N2)",
    dotColor: "#5B5280",
    badge: { text: "N1 & N2 · 50-60% of night", bg: "rgba(91,82,128,0.15)", border: "rgba(91,82,128,0.3)", color: "#7C6FA0" },
    heading: "The gateway to rest",
    description:
      "Light sleep is your transition zone - the bridge between wakefulness and deeper rest. Your brain produces sleep spindles and K-complexes, your body temperature drops, and your heart rate slows. You can be woken relatively easily in this stage.",
    whatHappens: [
      "Body temperature begins to drop",
      "Muscles relax and may twitch",
      "Brain waves slow from alpha to theta waves",
      "Eye movements slow and stop",
    ],
    melly: "Melly's melatonin helps you reach light sleep faster by reinforcing the natural sleep signal your brain is trying to send.",
    waveBorder: "rgba(91,82,128,0.15)",
    waveLabel: "Theta waves (4–8 Hz)",
    waveLabelColor: "#5B5280",
    Visual: WaveN1N2,
  },
  {
    tab: "Deep Sleep (N3)",
    dotColor: "#A78BFA",
    badge: { text: "N3 · 20-25% of night", bg: "rgba(167,139,250,0.12)", border: "rgba(167,139,250,0.3)", color: "#A78BFA" },
    heading: "Where real recovery happens",
    description:
      "Deep sleep is the most physically restorative stage. Your brain produces delta waves - the slowest brain waves - and your body does its most important work. Growth hormone floods your system, tissues repair, and your immune system strengthens. This is the sleep your body is always trying to maximise.",
    whatHappens: [
      "Growth hormone released for tissue repair",
      "Immune system strengthens and regenerates",
      "Brain clears metabolic waste via glymphatic system",
      "Blood pressure drops to its lowest point of the day",
    ],
    melly: "Ashwagandha in Melly reduces cortisol - the primary hormone that prevents deep sleep entry. Lower cortisol means more time in N3, which is where your body recovers most.",
    waveBorder: "rgba(167,139,250,0.15)",
    waveLabel: "Delta waves (0.5–4 Hz)",
    waveLabelColor: "#A78BFA",
    Visual: WaveN3,
  },
  {
    tab: "REM Sleep",
    dotColor: "#C084FC",
    badge: { text: "REM · 20-25% of night", bg: "rgba(192,132,252,0.12)", border: "rgba(192,132,252,0.3)", color: "#C084FC" },
    heading: "The mind's repair cycle",
    description:
      "REM - Rapid Eye Movement sleep - is where your brain processes the emotional and cognitive events of the day. Memory is consolidated, emotions are regulated, and creativity is restored. Your brain is almost as active in REM as when you are awake. Dreaming occurs here. Inadequate REM sleep is strongly linked to anxiety and depression.",
    whatHappens: [
      "Long-term memory consolidation",
      "Emotional processing and regulation",
      "Creative problem solving and insight",
      "Brain restores neurotransmitter balance",
    ],
    melly: "Better sleep overall means more complete REM cycles. Melly helps you get to sleep faster and stay asleep longer - giving your brain more time in the REM stages it needs.",
    waveBorder: "rgba(192,132,252,0.15)",
    waveLabel: "Mixed frequency waves + REMs",
    waveLabelColor: "#C084FC",
    Visual: WaveREM,
  },
  {
    tab: "Full Cycle",
    dotColor: "#E879F9",
    badge: { text: "Full Cycle · ~90 minutes", bg: "rgba(232,121,249,0.1)", border: "rgba(232,121,249,0.25)", color: "#E879F9" },
    heading: "The complete cycle",
    description:
      "A complete sleep cycle takes approximately 90 minutes and progresses from light sleep through deep sleep into REM. Your brain runs 4 to 5 of these cycles each night. The deep sleep portion is longer in earlier cycles. REM is longer in later cycles - which is why the last hour of sleep is cognitively the most important.",
    whatHappens: [
      "4-5 cycles per night (7-9 hours total)",
      "Early cycles: more deep sleep",
      "Later cycles: more REM sleep",
      "Each complete cycle is essential - cutting sleep short loses the most valuable REM stages",
    ],
    melly: "Every interrupted or shortened night means fewer complete cycles. Melly helps you achieve consistent, uninterrupted sleep - protecting all 4-5 cycles your brain needs.",
    waveBorder: "rgba(232,121,249,0.1)",
    waveLabel: "All stages in sequence",
    waveLabelColor: "#E879F9",
    Visual: WaveFullCycle,
  },
];

// ── StagePanel ────────────────────────────────────────────────────────────────

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7C6FA0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 3 }}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function StagePanel({ stage }: { stage: Stage }) {
  const { Visual } = stage;
  return (
    <div className="stage-panel-grid">
      {/* Left: content */}
      <div>
        <span
          className="font-sans"
          style={{
            background: stage.badge.bg,
            border: `1px solid ${stage.badge.border}`,
            color: stage.badge.color,
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            padding: "5px 14px",
            display: "inline-block",
          }}
        >
          {stage.badge.text}
        </span>

        <h3
          className="font-heading"
          style={{ fontWeight: 600, fontSize: 28, color: "#F5F3FF", marginTop: 16, marginBottom: 12 }}
        >
          {stage.heading}
        </h3>

        <p className="font-sans" style={{ fontSize: 15, color: "#9B8EC4", lineHeight: 1.8, marginBottom: 20 }}>
          {stage.description}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
          {stage.whatHappens.map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <CheckIcon />
              <span className="font-sans" style={{ fontSize: 14, color: "#9B8EC4", lineHeight: 1.6 }}>{item}</span>
            </div>
          ))}
        </div>

        {/* Melly connection */}
        <div
          style={{
            background: "rgba(192,132,252,0.05)",
            border: "1px solid rgba(192,132,252,0.1)",
            borderLeft: "3px solid #A78BFA",
            borderRadius: "0 12px 12px 0",
            padding: "16px 20px",
            display: "flex",
            gap: 10,
          }}
        >
          <MoonIcon />
          <p className="font-sans" style={{ fontSize: 13, color: "#9B8EC4", lineHeight: 1.65, margin: 0 }}>
            {stage.melly}
          </p>
        </div>
      </div>

      {/* Right: wave visual */}
      <div
        style={{
          background: "#111236",
          border: `1px solid ${stage.waveBorder}`,
          borderRadius: 24,
          padding: "40px 32px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 280,
        }}
      >
        <Visual />
        <p
          className="font-sans"
          style={{ fontSize: 12, color: stage.waveLabelColor, textAlign: "center", marginTop: 16, opacity: 0.85 }}
        >
          {stage.waveLabel}
        </p>
      </div>
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────

export default function StageTabs() {
  const [active, setActive] = useState(0);

  return (
    <div style={{ marginTop: 56 }}>
      {/* Tab row */}
      <div
        className="no-scrollbar"
        style={{
          display: "flex",
          borderBottom: "1px solid rgba(192,132,252,0.1)",
          maxWidth: 760,
          margin: "0 auto 48px",
          overflowX: "auto",
        }}
      >
        {STAGES.map((stage, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="font-heading"
            style={{
              padding: "16px 24px",
              fontSize: 14,
              fontWeight: 600,
              color: active === i ? "#F5F3FF" : "#5B5280",
              background: "transparent",
              border: "none",
              borderBottom: `2px solid ${active === i ? "#C084FC" : "transparent"}`,
              cursor: "pointer",
              transition: "all 0.2s ease",
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              gap: 7,
              marginBottom: -1,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: stage.dotColor,
                flexShrink: 0,
              }}
            />
            {stage.tab}
          </button>
        ))}
      </div>

      {/* Panel with AnimatePresence */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <StagePanel stage={STAGES[active]} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
