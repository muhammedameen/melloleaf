import { Moon, Wind, Flower2, Sun, CheckCircle2 } from "lucide-react";
import AnimatedDiv from "./AnimatedDiv";

interface Ingredient {
  name: string;
  dosage: string;
  note: string;
  icon: React.ReactNode;
  color: string;
  mechanism: string;
  evidence: string;
  benefit: string;
  benefitSub: string;
}

const INGREDIENTS: Ingredient[] = [
  {
    name: "Melatonin",
    dosage: "3mg per gummy",
    note: "Optimal physiological dose",
    color: "#C084FC",
    icon: <Moon size={48} color="#C084FC" strokeWidth={1.2} />,
    mechanism:
      "Melatonin binds to MT1 and MT2 receptors in the suprachiasmatic nucleus - your brain's master clock. This binding signals your entire body that it is nighttime and initiates the biological cascade that leads to sleep.",
    evidence:
      "Clinical trials consistently show melatonin reduces sleep onset time in people with delayed sleep phase. A meta-analysis of 19 studies found it reduced time to fall asleep by an average of 7 minutes - small but meaningful for people who typically lie awake for 30+ minutes.",
    benefit: "Faster sleep onset",
    benefitSub: "typically within 20-30 minutes",
  },
  {
    name: "Ashwagandha",
    dosage: "200mg KSM-66 per gummy",
    note: "Most studied ashwagandha extract",
    color: "#A78BFA",
    icon: <Wind size={48} color="#A78BFA" strokeWidth={1.2} />,
    mechanism:
      "Ashwagandha (KSM-66) is an adaptogen that works primarily by modulating the HPA axis - the hormonal system that controls your stress response. It reduces cortisol, the primary hormone that keeps you alert and prevents deep sleep entry.",
    evidence:
      "A double-blind randomised controlled trial published in Cureus found that 300mg of KSM-66 ashwagandha significantly improved sleep quality, sleep onset time, and morning alertness compared to placebo after 8 weeks.",
    benefit: "Deeper sleep",
    benefitSub: "by reducing cortisol-driven night waking",
  },
  {
    name: "Chamomile",
    dosage: "150mg extract per gummy",
    note: "Standardised apigenin content",
    color: "#E879F9",
    icon: <Flower2 size={48} color="#E879F9" strokeWidth={1.2} />,
    mechanism:
      "Chamomile contains apigenin, a flavonoid that binds to GABA-A receptors in the brain - the same receptor system targeted by many prescription sleep and anxiety medications, but without the dependency risk or cognitive side effects.",
    evidence:
      "A randomised controlled trial in older adults found that chamomile extract significantly improved sleep quality scores and reduced nighttime waking compared to placebo. The mechanism via GABA-A binding is well established in the literature.",
    benefit: "Calmer transition into sleep",
    benefitSub: "with less night waking",
  },
  {
    name: "Vitamin B6",
    dosage: "2mg per gummy",
    note: "167% of daily recommended value",
    color: "#5DCAA5",
    icon: <Sun size={48} color="#5DCAA5" strokeWidth={1.2} />,
    mechanism:
      "Vitamin B6 is a cofactor in the biosynthesis of serotonin from tryptophan, and subsequently in the conversion of serotonin to melatonin. It supports the entire biochemical chain of your body's natural sleep chemistry.",
    evidence:
      "Vitamin B6 supplementation is associated with more vivid dreams and better dream recall - an indicator of enhanced REM sleep. It also reduces the residual sedation that some sleep supplements cause, supporting a clear-headed morning wake.",
    benefit: "Clear-headed wake up",
    benefitSub: "with no next-day grogginess",
  },
];

function IngredientVisual({ ing }: { ing: Ingredient }) {
  return (
    <div
      style={{
        background: "#111236",
        border: `1px solid ${ing.color}28`,
        borderRadius: 24,
        padding: "52px 40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 320,
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 30%, ${ing.color}18 0%, transparent 60%)`,
          pointerEvents: "none",
        }}
      />

      {/* Icon in styled circle */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: 96,
          height: 96,
          borderRadius: "50%",
          background: `${ing.color}14`,
          border: `1px solid ${ing.color}30`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 28,
        }}
      >
        {ing.icon}
      </div>

      {/* Name */}
      <div
        className="font-heading"
        style={{ fontSize: 26, fontWeight: 700, color: "#F5F3FF", position: "relative", zIndex: 1 }}
      >
        {ing.name}
      </div>

      {/* Dosage */}
      <div
        className="font-sans"
        style={{ fontSize: 14, color: ing.color, marginTop: 8, fontWeight: 500, position: "relative", zIndex: 1 }}
      >
        {ing.dosage}
      </div>

      {/* Divider */}
      <div
        style={{
          width: 40,
          height: 1,
          background: `${ing.color}35`,
          margin: "16px auto",
          position: "relative",
          zIndex: 1,
        }}
      />

      {/* Note */}
      <div
        className="font-sans"
        style={{ fontSize: 12, color: "#5B5280", position: "relative", zIndex: 1, letterSpacing: "0.02em" }}
      >
        {ing.note}
      </div>
    </div>
  );
}

function IngredientContent({ ing }: { ing: Ingredient }) {
  return (
    <div>
      <div
        className="font-sans"
        style={{
          fontSize: 11,
          color: "#5B5280",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginBottom: 12,
          fontWeight: 500,
        }}
      >
        The Science
      </div>
      <h3 className="font-heading" style={{ fontSize: 32, fontWeight: 600, color: "#F5F3FF" }}>
        {ing.name}
      </h3>

      <div
        className="font-sans"
        style={{
          fontSize: 13,
          color: ing.color,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          fontWeight: 600,
          margin: "20px 0 8px",
        }}
      >
        How it works in your body
      </div>
      <p className="font-sans" style={{ fontSize: 15, color: "#9B8EC4", lineHeight: 1.8 }}>
        {ing.mechanism}
      </p>

      <div
        className="font-sans"
        style={{
          fontSize: 13,
          color: ing.color,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          fontWeight: 600,
          margin: "24px 0 8px",
        }}
      >
        What the research shows
      </div>
      <p className="font-sans" style={{ fontSize: 15, color: "#9B8EC4", lineHeight: 1.8 }}>
        {ing.evidence}
      </p>

      {/* Sleep benefit badge */}
      <div
        style={{
          marginTop: 24,
          background: "rgba(192,132,252,0.06)",
          border: "1px solid rgba(192,132,252,0.15)",
          borderRadius: 14,
          padding: "16px 20px",
          display: "flex",
          gap: 10,
          alignItems: "flex-start",
        }}
      >
        <CheckCircle2 size={16} color="#C084FC" strokeWidth={1.8} style={{ flexShrink: 0, marginTop: 1 }} />
        <div>
          <span className="font-sans" style={{ fontSize: 13, fontWeight: 600, color: "#F5F3FF" }}>
            Sleep benefit:{" "}
          </span>
          <span className="font-sans" style={{ fontSize: 13, color: "#9B8EC4" }}>
            {ing.benefit} - {ing.benefitSub}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function IngredientSection() {
  return (
    <section
      style={{
        background: "#0A0B1E",
        padding: "100px 0",
        borderTop: "1px solid rgba(192,132,252,0.06)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header */}
        <AnimatedDiv style={{ textAlign: "center" }}>
          <div
            className="font-sans"
            style={{ fontSize: 11, color: "#A78BFA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16 }}
          >
            ✦ Where Melly Fits In
          </div>
          <h2
            className="font-heading"
            style={{ fontWeight: 600, fontSize: "clamp(28px, 4vw, 48px)", color: "#F5F3FF", lineHeight: 1.2, letterSpacing: "-0.01em" }}
          >
            The science behind{" "}
            <span style={{ color: "#C084FC" }}>every Melly ingredient.</span>
          </h2>
          <p
            className="font-sans"
            style={{ fontSize: 18, color: "#9B8EC4", maxWidth: 480, margin: "20px auto 0", lineHeight: 1.8 }}
          >
            Melly is not just a sleep supplement. Every ingredient is chosen based on specific sleep
            science - targeting the most common reasons people struggle to sleep.
          </p>
        </AnimatedDiv>

        {/* Ingredient rows */}
        <div style={{ marginTop: 56 }}>
          {INGREDIENTS.map((ing, i) => {
            // Even rows (i=1,3): visual moves to right on desktop via lg:order-last
            const isEven = i % 2 === 1;
            return (
              <div key={ing.name} className="ingredient-row">
                {/* Visual - always first in DOM; even rows pushed right on lg via Tailwind */}
                <AnimatedDiv
                  from={isEven ? "right" : "left"}
                  className={isEven ? "lg:order-last" : ""}
                >
                  <IngredientVisual ing={ing} />
                </AnimatedDiv>

                <AnimatedDiv
                  from={isEven ? "left" : "right"}
                  delay={0.1}
                >
                  <IngredientContent ing={ing} />
                </AnimatedDiv>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
