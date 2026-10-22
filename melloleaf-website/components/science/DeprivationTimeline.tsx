"use client";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

interface TimelineItem {
  time: string;
  sub: string;
  color: string;
  badge: { bg: string; border: string; color: string; text: string };
  heading: string;
  effects: string[];
}

const ITEMS: TimelineItem[] = [
  {
    time: "24 hrs",
    sub: "one missed night",
    color: "#7C6FA0",
    badge: { bg: "rgba(124,111,160,0.1)", border: "rgba(124,111,160,0.2)", color: "#7C6FA0", text: "Mild Impairment" },
    heading: "You notice it",
    effects: [
      "Reduced attention and reaction time",
      "Increased irritability and stress",
      "Mild cognitive slowing",
      "Greater hunger (ghrelin spikes)",
    ],
  },
  {
    time: "48 hrs",
    sub: "two nights",
    color: "rgba(245,166,35,0.9)",
    badge: { bg: "rgba(245,166,35,0.08)", border: "rgba(245,166,35,0.2)", color: "rgba(245,166,35,0.9)", text: "Significant Impact" },
    heading: "Performance drops sharply",
    effects: [
      "Cognitive performance equivalent to 0.05% blood alcohol",
      "Microsleeps begin (brief involuntary sleep episodes)",
      "Immune function measurably reduced",
      "Emotional regulation impaired",
    ],
  },
  {
    time: "72 hrs+",
    sub: "three or more nights",
    color: "rgba(255,100,100,0.9)",
    badge: { bg: "rgba(255,100,100,0.08)", border: "rgba(255,100,100,0.2)", color: "rgba(255,100,100,0.9)", text: "Severe Impairment" },
    heading: "The body starts to break down",
    effects: [
      "Hallucinations can begin",
      "Severe cognitive impairment",
      "Metabolism significantly disrupted",
      "Immune system seriously compromised",
    ],
  },
  {
    time: "Chronic",
    sub: "consistently under 6 hours",
    color: "rgba(255,80,80,0.9)",
    badge: { bg: "rgba(255,80,80,0.08)", border: "rgba(255,80,80,0.2)", color: "rgba(255,80,80,0.9)", text: "Long-term Damage" },
    heading: "The invisible accumulation",
    effects: [
      "Significantly elevated risk of heart disease and hypertension",
      "Increased cancer risk (multiple studies)",
      "Accelerated cellular aging",
      "Substantially higher risk of type 2 diabetes",
    ],
  },
];

export default function DeprivationTimeline() {
  return (
    <div style={{ maxWidth: 800, margin: "64px auto 0" }}>
      {ITEMS.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.15 }}
          style={{ display: "flex", gap: 0 }}
        >
          {/* Left: time marker */}
          <div
            style={{
              width: 130,
              flexShrink: 0,
              textAlign: "right",
              paddingRight: 28,
              borderRight: "2px solid rgba(192,132,252,0.15)",
              position: "relative",
              paddingBottom: i < ITEMS.length - 1 ? 48 : 16,
            }}
          >
            <div
              className="font-heading"
              style={{ fontSize: 20, fontWeight: 700, color: item.color, lineHeight: 1.2 }}
            >
              {item.time}
            </div>
            <div className="font-sans" style={{ fontSize: 11, color: "#5B5280", marginTop: 4 }}>
              {item.sub}
            </div>
            {/* Connector dot */}
            <div
              style={{
                position: "absolute",
                right: -6,
                top: 8,
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: item.color,
                border: "2px solid #0F1128",
              }}
            />
          </div>

          {/* Right: content */}
          <div style={{ paddingLeft: 32, paddingBottom: i < ITEMS.length - 1 ? 48 : 16, flex: 1 }}>
            <span
              className="font-sans"
              style={{
                background: item.badge.bg,
                border: `1px solid ${item.badge.border}`,
                color: item.badge.color,
                borderRadius: 999,
                padding: "3px 12px",
                fontSize: 11,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                display: "inline-block",
                marginBottom: 12,
              }}
            >
              {item.badge.text}
            </span>

            <div
              className="font-heading"
              style={{ fontSize: 20, fontWeight: 600, color: "#F5F3FF", marginBottom: 10 }}
            >
              {item.heading}
            </div>

            {item.effects.map((effect, j) => (
              <div key={j} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "flex-start" }}>
                <AlertCircle
                  size={13}
                  strokeWidth={1.8}
                  style={{ flexShrink: 0, marginTop: 2, color: item.color } as React.CSSProperties}
                />
                <span className="font-sans" style={{ fontSize: 14, color: "#9B8EC4", lineHeight: 1.6 }}>
                  {effect}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      ))}

      {/* Source note */}
      <div
        style={{
          textAlign: "center",
          marginTop: 16,
          paddingTop: 24,
          borderTop: "1px solid rgba(192,132,252,0.06)",
        }}
      >
        <p className="font-sans" style={{ fontSize: 12, color: "#5B5280", marginBottom: 8 }}>
          Effects sourced from NSF research and peer-reviewed sleep studies.
        </p>
        <a
          href="https://www.thensf.org/sleep-health-topics/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans nsf-text-link"
          style={{ fontSize: 12, color: "#A78BFA", textDecoration: "none" }}
        >
          View NSF research →
        </a>
      </div>
    </div>
  );
}
