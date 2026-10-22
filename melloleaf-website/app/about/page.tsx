import type { Metadata } from "next";
import Link from "next/link";
import { Heart, Leaf, FlaskConical, Eye, Users, ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import AnimatedDiv from "@/components/science/AnimatedDiv";
import AnimatedGrid from "@/components/science/AnimatedGrid";

export const metadata: Metadata = {
  title: "About Us | MelloLeaf Wellness",
  description:
    "MelloLeaf Wellness is an Indian wellness brand on a mission to fix India's sleep crisis with natural, non-habit forming sleep supplements. Learn our story and values.",
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const FOUNDING_VALUES = [
  "Evidence-based ingredients",
  "No artificial fillers",
  "Transparent dosing",
  "Made in India",
];

const PROBLEM_STATS = [
  { value: "87%", label: "of Indians report trouble sleeping at least once a week" },
  { value: "₹0", label: "spent on sleep education in traditional healthcare visits" },
  { value: "1 in 3", label: "adults chronically underslept, affecting every area of life" },
];

const MISSION_PILLARS = [
  {
    icon: <FlaskConical size={22} color="#C084FC" strokeWidth={1.5} />,
    color: "#C084FC",
    title: "Science first",
    body: "Every ingredient in Melly is chosen because of peer-reviewed research - not marketing trends or cost optimisation.",
  },
  {
    icon: <Eye size={22} color="#A78BFA" strokeWidth={1.5} />,
    color: "#A78BFA",
    title: "Total transparency",
    body: "We list every ingredient, every dosage, every source. No proprietary blends. No hidden fillers. No surprises.",
  },
  {
    icon: <Leaf size={22} color="#5DCAA5" strokeWidth={1.5} />,
    color: "#5DCAA5",
    title: "Natural by default",
    body: "Melly works with your body's own sleep chemistry - not against it. No sedatives. No dependency. No next-day fog.",
  },
  {
    icon: <Heart size={22} color="#E879F9" strokeWidth={1.5} />,
    color: "#E879F9",
    title: "Built for India",
    body: "Formulated for Indian sleep patterns, Indian stress, Indian diets - and priced to be genuinely accessible.",
  },
];

const VALUES = [
  {
    number: "01",
    title: "Honesty over hype",
    body: "We will never claim Melly is a miracle cure. Sleep is complex. We explain what each ingredient does and what the research actually shows.",
  },
  {
    number: "02",
    title: "Education is product",
    body: "The sleep science content we publish is not marketing copy. It is genuinely useful information that we believe everyone deserves to know.",
  },
  {
    number: "03",
    title: "No pressure, ever",
    body: "We do not use dark patterns, artificial urgency, or misleading claims. If Melly is right for you, you will know - we trust you to decide.",
  },
  {
    number: "04",
    title: "Better, not just different",
    body: "We are not competing on price or packaging. We are competing on quality of formulation and quality of information.",
  },
  {
    number: "05",
    title: "Long-term thinking",
    body: "Sleep is a lifetime relationship. We are building a brand that earns trust over years, not one that extracts value from a single purchase.",
  },
];

const COMPANY_DETAILS = [
  { label: "Founded", value: "2025" },
  { label: "Headquarters", value: "Calicut, Kerala" },
  { label: "Category", value: "Sleep wellness supplement" },
  { label: "Format", value: "Sleep gummies" },
  { label: "Distribution", value: "Direct-to-consumer, India" },
];

// ─── Components ───────────────────────────────────────────────────────────────

function SectionEyebrow({ text }: { text: string }) {
  return (
    <div
      className="font-sans"
      style={{
        fontSize: 11,
        color: "#A78BFA",
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        marginBottom: 16,
      }}
    >
      ✦ {text}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <main style={{ background: "#0A0B1E", minHeight: "100vh" }}>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        style={{
          background: "linear-gradient(180deg, #0D0E26 0%, #0A0B1E 100%)",
          padding: "120px 0 80px",
          borderBottom: "1px solid rgba(192,132,252,0.06)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background orbs */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -80,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(192,132,252,0.07) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -60,
            left: -60,
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(167,139,250,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="about-hero-grid">
            {/* Left: content */}
            <AnimatedDiv from="left">
              <SectionEyebrow text="Our Story" />
              <h1
                className="font-heading"
                style={{
                  fontWeight: 700,
                  fontSize: "clamp(36px, 5vw, 60px)",
                  color: "#F5F3FF",
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                  marginBottom: 24,
                }}
              >
                Built because{" "}
                <span style={{ color: "#C084FC" }}>sleep matters.</span>
              </h1>
              <p
                className="font-sans"
                style={{ fontSize: 17, color: "#9B8EC4", lineHeight: 1.8, maxWidth: 480, marginBottom: 36 }}
              >
                MelloLeaf was founded by people who know what it feels like to be exhausted but
                unable to sleep - and who were frustrated by the lack of honest, science-backed
                options in the Indian market.
              </p>

              {/* Founding value pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {FOUNDING_VALUES.map((v) => (
                  <span
                    key={v}
                    className="font-sans"
                    style={{
                      background: "rgba(192,132,252,0.07)",
                      border: "1px solid rgba(192,132,252,0.18)",
                      borderRadius: 999,
                      padding: "6px 16px",
                      fontSize: 13,
                      color: "#C084FC",
                      fontWeight: 500,
                    }}
                  >
                    {v}
                  </span>
                ))}
              </div>
            </AnimatedDiv>

            {/* Right: brand card */}
            <AnimatedDiv from="right" delay={0.15}>
              <div
                style={{
                  background: "#111236",
                  border: "1px solid rgba(192,132,252,0.12)",
                  borderRadius: 24,
                  padding: "48px 40px",
                  textAlign: "center",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "radial-gradient(ellipse at 50% 0%, rgba(192,132,252,0.08) 0%, transparent 60%)",
                    pointerEvents: "none",
                  }}
                />
                {/* Logo mark */}
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #C084FC22, #A78BFA22)",
                    border: "1px solid rgba(192,132,252,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <Leaf size={36} color="#C084FC" strokeWidth={1.2} />
                </div>
                <div
                  className="font-heading"
                  style={{ fontSize: 28, fontWeight: 700, color: "#F5F3FF", position: "relative", zIndex: 1, marginBottom: 8 }}
                >
                  MelloLeaf
                </div>
                <div
                  className="font-sans"
                  style={{ fontSize: 14, color: "#9B8EC4", position: "relative", zIndex: 1, marginBottom: 32, lineHeight: 1.6 }}
                >
                  Sleep gummies formulated on science,<br />
                  made for Indian nights.
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 16,
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  {[
                    { v: "4", l: "Key ingredients" },
                    { v: "100%", l: "Transparent dosing" },
                    { v: "3+", l: "Clinical studies cited" },
                    { v: "India", l: "Made & shipped" },
                  ].map((item) => (
                    <div
                      key={item.l}
                      style={{
                        background: "rgba(192,132,252,0.05)",
                        border: "1px solid rgba(192,132,252,0.08)",
                        borderRadius: 12,
                        padding: "16px 12px",
                      }}
                    >
                      <div className="font-heading" style={{ fontSize: 22, fontWeight: 700, color: "#C084FC" }}>
                        {item.v}
                      </div>
                      <div className="font-sans" style={{ fontSize: 11, color: "#5B5280", marginTop: 4 }}>
                        {item.l}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedDiv>
          </div>
        </div>
      </section>

      {/* ── PROBLEM ────────────────────────────────────────────────────────── */}
      <section style={{ padding: "100px 0", borderBottom: "1px solid rgba(192,132,252,0.06)" }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <AnimatedDiv style={{ textAlign: "center", marginBottom: 64 }}>
            <SectionEyebrow text="Why We Exist" />
            <h2
              className="font-heading"
              style={{ fontWeight: 600, fontSize: "clamp(28px, 4vw, 48px)", color: "#F5F3FF", lineHeight: 1.2 }}
            >
              India has a sleep crisis.{" "}
              <span style={{ color: "#C084FC" }}>Nobody is talking about it.</span>
            </h2>
          </AnimatedDiv>

          {/* Stats */}
          <AnimatedGrid className="about-problem-stats">
            {PROBLEM_STATS.map((stat) => (
              <div
                key={stat.value}
                style={{
                  background: "#111236",
                  border: "1px solid rgba(192,132,252,0.1)",
                  borderRadius: 20,
                  padding: "36px 28px",
                  textAlign: "center",
                  height: "100%",
                }}
              >
                <div
                  className="font-heading"
                  style={{ fontSize: 44, fontWeight: 700, color: "#C084FC", lineHeight: 1, marginBottom: 16 }}
                >
                  {stat.value}
                </div>
                <div className="font-sans" style={{ fontSize: 15, color: "#9B8EC4", lineHeight: 1.6 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </AnimatedGrid>

          {/* Narrative pull quote */}
          <AnimatedDiv delay={0.2} style={{ marginTop: 48 }}>
            <div
              style={{
                background: "#111236",
                border: "1px solid rgba(192,132,252,0.1)",
                borderLeft: "3px solid #C084FC",
                borderRadius: "0 20px 20px 0",
                padding: "40px 48px",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  left: 24,
                  fontSize: 80,
                  color: "rgba(192,132,252,0.08)",
                  fontFamily: "Georgia, serif",
                  lineHeight: 1,
                  userSelect: "none",
                }}
              >
                &ldquo;
              </div>
              <p
                className="font-sans"
                style={{ fontSize: 17, color: "#9B8EC4", lineHeight: 1.9, maxWidth: 760, position: "relative", zIndex: 1 }}
              >
                When we looked at the Indian supplement market, we found two extremes: overpriced
                international products marketed with celebrity endorsements and no ingredient
                transparency, or cheap local products with underdosed, unproven formulations.
                Neither was acceptable. So we built something better.
              </p>
              <div
                className="font-sans"
                style={{ marginTop: 20, fontSize: 13, color: "#5B5280", fontStyle: "italic" }}
              >
                - The MelloLeaf founding team
              </div>
            </div>
          </AnimatedDiv>
        </div>
      </section>

      {/* ── MISSION ────────────────────────────────────────────────────────── */}
      <section
        id="mission"
        style={{ padding: "100px 0", background: "#0D0E26", borderBottom: "1px solid rgba(192,132,252,0.06)" }}
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <AnimatedDiv style={{ textAlign: "center", marginBottom: 64 }}>
            <SectionEyebrow text="Our Mission" />
            <h2
              className="font-heading"
              style={{ fontWeight: 600, fontSize: "clamp(28px, 4vw, 48px)", color: "#F5F3FF", lineHeight: 1.2 }}
            >
              Make quality sleep accessible{" "}
              <span style={{ color: "#C084FC" }}>to every Indian.</span>
            </h2>
            <p
              className="font-sans"
              style={{ fontSize: 17, color: "#9B8EC4", maxWidth: 540, margin: "20px auto 0", lineHeight: 1.8 }}
            >
              Not as a luxury product. Not with confusing jargon. Not with misleading marketing.
              Just honest ingredients, honest information, and honest pricing.
            </p>
          </AnimatedDiv>

          <AnimatedGrid className="about-mission-grid">
            {MISSION_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                style={{
                  background: "#111236",
                  border: "1px solid rgba(192,132,252,0.1)",
                  borderRadius: 20,
                  padding: "32px 28px",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: `${pillar.color}14`,
                    border: `1px solid ${pillar.color}25`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                  }}
                >
                  {pillar.icon}
                </div>
                <div
                  className="font-heading"
                  style={{ fontSize: 18, fontWeight: 600, color: "#F5F3FF", marginBottom: 10 }}
                >
                  {pillar.title}
                </div>
                <p className="font-sans" style={{ fontSize: 14, color: "#9B8EC4", lineHeight: 1.7 }}>
                  {pillar.body}
                </p>
              </div>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* ── VALUES ─────────────────────────────────────────────────────────── */}
      <section style={{ padding: "100px 0", borderBottom: "1px solid rgba(192,132,252,0.06)" }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <AnimatedDiv style={{ marginBottom: 56 }}>
            <SectionEyebrow text="What We Stand For" />
            <h2
              className="font-heading"
              style={{ fontWeight: 600, fontSize: "clamp(28px, 4vw, 48px)", color: "#F5F3FF", lineHeight: 1.2 }}
            >
              Five things we will never{" "}
              <span style={{ color: "#C084FC" }}>compromise on.</span>
            </h2>
          </AnimatedDiv>

          <div>
            {VALUES.map((v, i) => (
              <AnimatedDiv key={v.number} delay={i * 0.08}>
                <div
                  className="about-value-row"
                  style={{
                    display: "flex",
                    gap: 48,
                    alignItems: "flex-start",
                    padding: "32px 0",
                    borderBottom: i < VALUES.length - 1 ? "1px solid rgba(192,132,252,0.08)" : "none",
                  }}
                >
                  <div
                    className="font-heading about-value-number"
                    style={{ fontSize: 13, color: "rgba(192,132,252,0.4)", fontWeight: 600, flexShrink: 0, marginTop: 4, minWidth: 28 }}
                  >
                    {v.number}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      className="font-heading"
                      style={{ fontSize: 20, fontWeight: 600, color: "#F5F3FF", marginBottom: 10 }}
                    >
                      {v.title}
                    </div>
                    <p className="font-sans" style={{ fontSize: 15, color: "#9B8EC4", lineHeight: 1.8 }}>
                      {v.body}
                    </p>
                  </div>
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPANY INFO ───────────────────────────────────────────────────── */}
      <section
        style={{ padding: "100px 0", background: "#0D0E26", borderBottom: "1px solid rgba(192,132,252,0.06)" }}
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="about-company-grid">
            {/* Left: detail rows */}
            <AnimatedDiv from="left">
              <SectionEyebrow text="Company" />
              <h2
                className="font-heading"
                style={{ fontWeight: 600, fontSize: "clamp(24px, 3.5vw, 40px)", color: "#F5F3FF", lineHeight: 1.2, marginBottom: 40 }}
              >
                The people behind Melly.
              </h2>

              {COMPANY_DETAILS.map((detail, i) => (
                <div
                  key={detail.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px 0",
                    borderBottom: i < COMPANY_DETAILS.length - 1 ? "1px solid rgba(192,132,252,0.08)" : "none",
                  }}
                >
                  <span className="font-sans" style={{ fontSize: 13, color: "#5B5280", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {detail.label}
                  </span>
                  <span className="font-sans" style={{ fontSize: 14, color: "#F5F3FF", fontWeight: 500 }}>
                    {detail.value}
                  </span>
                </div>
              ))}

              <div style={{ marginTop: 40, display: "flex", gap: 16, flexWrap: "wrap" }}>
                <a
                  href="mailto:hello@melloleaf.in"
                  className="font-sans"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 14,
                    color: "#9B8EC4",
                    textDecoration: "none",
                  }}
                >
                  <Mail size={14} color="#C084FC" />
                  hello@melloleaf.in
                </a>
                <a
                  href="tel:+919539512022"
                  className="font-sans"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 14,
                    color: "#9B8EC4",
                    textDecoration: "none",
                  }}
                >
                  <Phone size={14} color="#C084FC" />
                  +91 95395 12022
                </a>
              </div>
            </AnimatedDiv>

            {/* Right: office card */}
            <AnimatedDiv from="right" delay={0.15}>
              <div
                style={{
                  background: "#111236",
                  border: "1px solid rgba(192,132,252,0.1)",
                  borderRadius: 24,
                  overflow: "hidden",
                }}
              >
                {/* Map placeholder */}
                <div
                  style={{
                    height: 200,
                    background: "linear-gradient(135deg, #0D0E26 0%, #111236 50%, #0D0E26 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderBottom: "1px solid rgba(192,132,252,0.08)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Grid overlay */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundImage: "linear-gradient(rgba(192,132,252,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(192,132,252,0.04) 1px, transparent 1px)",
                      backgroundSize: "40px 40px",
                    }}
                  />
                  <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "50%",
                        background: "rgba(192,132,252,0.15)",
                        border: "2px solid rgba(192,132,252,0.4)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 12px",
                      }}
                    >
                      <MapPin size={20} color="#C084FC" />
                    </div>
                    <div className="font-sans" style={{ fontSize: 12, color: "#5B5280" }}>
                      Calicut, Kerala
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div style={{ padding: "28px 32px" }}>
                  <div
                    className="font-heading"
                    style={{ fontSize: 16, fontWeight: 600, color: "#F5F3FF", marginBottom: 12 }}
                  >
                    Our office
                  </div>
                  <div className="font-sans" style={{ fontSize: 14, color: "#9B8EC4", lineHeight: 1.8 }}>
                    MelloLeaf Wellness LLP<br />
                    HeadQ Pvt Ltd, 1302, 3rd Floor<br />
                    Hilite Business Park, Palazhi<br />
                    Calicut, Kerala - 673014
                  </div>
                  <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
                    <a
                      href="mailto:hello@melloleaf.in"
                      className="font-sans"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 13,
                        color: "#C084FC",
                        textDecoration: "none",
                      }}
                    >
                      <Mail size={13} color="#C084FC" /> Email us
                    </a>
                    <span style={{ color: "rgba(192,132,252,0.2)" }}>·</span>
                    <Link
                      href="/contact"
                      className="font-sans"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 13,
                        color: "#9B8EC4",
                        textDecoration: "none",
                      }}
                    >
                      Contact form <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedDiv>
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────────── */}
      <section style={{ padding: "100px 0" }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <AnimatedDiv style={{ textAlign: "center" }}>
            <SectionEyebrow text="What's Next" />
            <h2
              className="font-heading"
              style={{ fontWeight: 600, fontSize: "clamp(28px, 4vw, 48px)", color: "#F5F3FF", lineHeight: 1.2, marginBottom: 20 }}
            >
              Ready to sleep better?
            </h2>
            <p
              className="font-sans"
              style={{ fontSize: 17, color: "#9B8EC4", maxWidth: 440, margin: "0 auto 40px", lineHeight: 1.8 }}
            >
              Take our sleep quiz, read the science, or order your first pack.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href="/sleep-quiz"
                className="font-heading about-cta-primary"
                style={{
                  background: "#C084FC",
                  color: "#0A0B1E",
                  borderRadius: 999,
                  padding: "14px 32px",
                  fontSize: 15,
                  fontWeight: 600,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  transition: "background 0.2s",
                }}
              >
                Take the Sleep Quiz <ArrowRight size={16} />
              </Link>
              <Link
                href="/sleep-science"
                className="font-heading about-cta-secondary"
                style={{
                  background: "transparent",
                  border: "1px solid rgba(192,132,252,0.3)",
                  color: "#C084FC",
                  borderRadius: 999,
                  padding: "14px 32px",
                  fontSize: 15,
                  fontWeight: 600,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  transition: "border-color 0.2s, color 0.2s",
                }}
              >
                Read the Science
              </Link>
              <Link
                href="/contact"
                className="font-heading about-cta-tertiary"
                style={{
                  background: "transparent",
                  color: "#9B8EC4",
                  borderRadius: 999,
                  padding: "14px 32px",
                  fontSize: 15,
                  fontWeight: 600,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  transition: "color 0.2s",
                }}
              >
                <Users size={16} /> Get in touch
              </Link>
            </div>
          </AnimatedDiv>
        </div>
      </section>
    </main>
  );
}
