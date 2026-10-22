import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  ExternalLink,
  ChevronDown,
  Brain,
  Heart,
  Shield,
  Activity,
  Zap,
  Smile,
  Clock,
} from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import StatsCounter from "@/components/science/StatsCounter";
import StageTabs from "@/components/science/StageTabs";
import DeprivationTimeline from "@/components/science/DeprivationTimeline";
import AnimatedDiv from "@/components/science/AnimatedDiv";
import AnimatedGrid from "@/components/science/AnimatedGrid";
import IngredientSection from "@/components/science/IngredientSection";

export const metadata: Metadata = {
  title: "Sleep Science | The Science of Better Sleep · MelloLeaf Wellness",
  description:
    "Everything you need to know about sleep science - sleep cycles, stages, the biology of rest, and why quality sleep is the foundation of a healthy life. Sourced from the National Sleep Foundation.",
};

// ── Shared section header ─────────────────────────────────────────────────────

function SectionHeader({
  eyebrow,
  headline,
  accentPhrase,
  sub,
  subWidth = 520,
}: {
  eyebrow: string;
  headline: string;
  accentPhrase: string;
  sub?: string;
  subWidth?: number;
}) {
  const before = headline.slice(0, headline.indexOf(accentPhrase));
  const after = headline.slice(headline.indexOf(accentPhrase) + accentPhrase.length);
  return (
    <AnimatedDiv style={{ textAlign: "center" }}>
      <div
        className="font-sans"
        style={{ fontSize: 11, color: "#A78BFA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16 }}
      >
        {eyebrow}
      </div>
      <h2
        className="font-heading"
        style={{ fontWeight: 600, fontSize: "clamp(28px, 4vw, 48px)", color: "#F5F3FF", lineHeight: 1.2, letterSpacing: "-0.01em" }}
      >
        {before}
        <span style={{ color: "#C084FC" }}>{accentPhrase}</span>
        {after}
      </h2>
      {sub && (
        <p
          className="font-sans"
          style={{ fontSize: 18, color: "#9B8EC4", maxWidth: subWidth, margin: "20px auto 0", lineHeight: 1.8 }}
        >
          {sub}
        </p>
      )}
    </AnimatedDiv>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────

const BODY_SYSTEMS = [
  { Icon: Brain, system: "Brain & Memory", impact: "Consolidates memories, clears toxic proteins, restores cognitive function overnight." },
  { Icon: Heart, system: "Cardiovascular", impact: "Heart rate and blood pressure drop during sleep, giving your heart essential rest." },
  { Icon: Shield, system: "Immune System", impact: "Produces cytokines and immune cells that fight infection and inflammation while you rest." },
  { Icon: Activity, system: "Metabolism", impact: "Regulates insulin, hunger hormones, and energy storage - disrupted by poor sleep." },
  { Icon: Zap, system: "Hormonal System", impact: "Growth hormone is released almost exclusively during deep sleep driving repair and recovery." },
  { Icon: Smile, system: "Mental Health", impact: "Emotional regulation, stress resilience, and mood all depend on adequate REM sleep." },
];

const RESEARCH_CARDS = [
  { category: "Immunity", finding: "Adults who sleep fewer than **6 hours per night** are 4 times more likely to catch a cold when exposed to a virus compared to those sleeping 7 hours or more.", source: "Carnegie Mellon / NSF", url: "https://www.thensf.org/sleep-health-topics/" },
  { category: "Cognition", finding: "After **17 to 19 hours without sleep**, cognitive performance is comparable to a blood alcohol concentration of 0.05% - enough to legally impair driving in most countries.", source: "NSF Sleep Research", url: "https://www.thensf.org/sleep-health-topics/" },
  { category: "Brain Health", finding: "During deep sleep the brain's glymphatic system clears **toxic waste proteins** including amyloid-beta - the same proteins that accumulate in Alzheimer's disease.", source: "National Sleep Foundation", url: "https://www.thensf.org/sleep-health-topics/" },
  { category: "Genetics", finding: "Just **one week of sleeping 6 hours per night** alters the expression of over 700 genes - including those regulating inflammation, immunity, and stress response.", source: "NSF Sleep Health Index", url: "https://www.thensf.org/sleep-health-index/" },
  { category: "Longevity", finding: "People who consistently get **7 to 9 hours of sleep** score significantly higher on cognitive tests, report better wellbeing, and statistically live longer.", source: "NSF Sleep Guidelines", url: "https://www.thensf.org/guidelines/" },
  { category: "Melatonin", finding: "Melatonin supplementation at **physiological doses of 0.5 to 3mg** is shown to reduce sleep onset time by up to 34% in healthy adults with delayed sleep phase.", source: "Sleep Health Journal", url: "https://www.thensf.org/sleep-health-journal/" },
  { category: "Mental Health", finding: "REM sleep deprivation specifically is linked to a **significantly higher risk of anxiety and depression** - the emotional processing that happens in REM cannot be replaced.", source: "NSF Research", url: "https://www.thensf.org/sleep-health-topics/" },
  { category: "Cardiovascular", finding: "People sleeping fewer than **6 hours regularly** have a 48% higher risk of developing heart disease and a 15% higher risk of stroke.", source: "NSF Cardiovascular Research", url: "https://www.thensf.org/sleep-health-topics/" },
];

const AGE_ROWS = [
  { group: "Newborns (0-3 months)", recommended: "14-17 hours", appropriate: "11-19 hours", highlight: false },
  { group: "Infants (4-11 months)", recommended: "12-15 hours", appropriate: "10-18 hours", highlight: false },
  { group: "Toddlers (1-2 years)", recommended: "11-14 hours", appropriate: "9-16 hours", highlight: false },
  { group: "Preschoolers (3-5 years)", recommended: "10-13 hours", appropriate: "8-14 hours", highlight: false },
  { group: "School-age (6-13 years)", recommended: "9-11 hours", appropriate: "7-12 hours", highlight: false },
  { group: "Teenagers (14-17 years)", recommended: "8-10 hours", appropriate: "7-11 hours", highlight: false },
  { group: "Adults (18-64 years)", recommended: "7-9 hours", appropriate: "6-11 hours", highlight: true },
  { group: "Older adults (65+)", recommended: "7-8 hours", appropriate: "5-9 hours", highlight: false },
];

const NSF_LINKS = [
  { title: "Sleep Health Topics", url: "https://www.thensf.org/sleep-health-topics/" },
  { title: "NSF Sleep Guidelines", url: "https://www.thensf.org/guidelines/" },
  { title: "Sleep Health Index Research", url: "https://www.thensf.org/sleep-health-index/" },
  { title: "Sleep in America Polls", url: "https://www.thensf.org/sleep-in-america-polls/" },
  { title: "Sleep Health Journal", url: "https://www.thensf.org/sleep-health-journal/" },
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function SleepSciencePage() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <main style={{ backgroundColor: "#0A0B1E", minHeight: "100vh", paddingTop: 100 }}>

      {/* ─────────────────────────────────── HERO */}
      <section style={{ background: "#0A0B1E", padding: "80px 0 100px", position: "relative", overflow: "hidden" }}>
        {/* Atmospheric glow */}
        <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 900, height: 500, background: "radial-gradient(ellipse, rgba(192,132,252,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
        {/* Crescent */}
        <div style={{ position: "absolute", top: -20, right: 80, width: 120, height: 120, border: "2px solid rgba(192,132,252,0.08)", borderRadius: "50%", boxShadow: "-30px 10px 0 rgba(192,132,252,0.05)", pointerEvents: "none" }} />

        <div className="max-w-[1200px] mx-auto px-6 md:px-12" style={{ position: "relative", textAlign: "center" }}>
          {/* NSF badge */}
          <AnimatedDiv delay={0.1} style={{ display: "inline-block", marginBottom: 24 }}>
            <a href="https://www.thensf.org" target="_blank" rel="noopener noreferrer" className="nsf-badge-link"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(192,132,252,0.06)", border: "1px solid rgba(192,132,252,0.15)", borderRadius: 999, padding: "8px 20px", textDecoration: "none" }}>
              <BookOpen size={14} color="#A78BFA" strokeWidth={1.8} />
              <span className="font-sans" style={{ fontSize: 12, color: "#7C6FA0", fontWeight: 500 }}>Content sourced from the National Sleep Foundation</span>
              <ExternalLink size={11} color="#5B5280" strokeWidth={1.8} />
            </a>
          </AnimatedDiv>

          {/* Eyebrow */}
          <AnimatedDiv delay={0.15}>
            <div className="font-sans" style={{ fontSize: 11, color: "#A78BFA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16 }}>✦ Sleep Science</div>
          </AnimatedDiv>

          {/* H1 */}
          <AnimatedDiv delay={0.2} style={{ maxWidth: 800, margin: "0 auto" }}>
            <h1 className="font-heading" style={{ fontWeight: 700, fontSize: "clamp(40px, 6vw, 64px)", color: "#F5F3FF", lineHeight: 1.08, letterSpacing: "-0.02em" }}>
              Sleep isn&apos;t downtime.
              <br />It&apos;s when your body does
              <br />its <span style={{ color: "#C084FC" }}>most important work.</span>
            </h1>
          </AnimatedDiv>

          {/* Sub */}
          <AnimatedDiv delay={0.3} style={{ maxWidth: 600, margin: "24px auto 0" }}>
            <p className="font-sans" style={{ fontSize: "clamp(17px, 2vw, 20px)", color: "#9B8EC4", lineHeight: 1.8 }}>
              Modern sleep science has revealed something profound: the hours you spend asleep are among the most
              biologically active of your day. Here is what actually happens - and why it matters more than almost
              anything else you do.
            </p>
          </AnimatedDiv>

          {/* Stats counter */}
          <StatsCounter />

          {/* Scroll indicator */}
          <AnimatedDiv delay={0.5} style={{ marginTop: 48, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <span className="font-sans" style={{ fontSize: 10, color: "#3D3A52", textTransform: "uppercase", letterSpacing: "0.12em" }}>EXPLORE THE SCIENCE</span>
            <div className="bounce-down"><ChevronDown size={16} color="#5B5280" strokeWidth={1.8} /></div>
          </AnimatedDiv>
        </div>
      </section>

      {/* ──────────────────────────── WHY SLEEP MATTERS */}
      <section style={{ background: "#0F1128", padding: "100px 0", borderTop: "1px solid rgba(192,132,252,0.06)" }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <SectionHeader
            eyebrow="✦ The Foundation"
            headline="Sleep is not a lifestyle choice. It is a biological necessity."
            accentPhrase="biological necessity."
            sub="Every system in your body depends on sleep to function. Not just to feel good - to function at all."
          />

          <div className="why-sleep-grid">
            {/* Left: body systems grid */}
            <AnimatedGrid className="body-systems-grid">
              {BODY_SYSTEMS.map(({ Icon, system, impact }) => (
                <div key={system} className="body-system-card" style={{ background: "#0A0B1E", border: "1px solid rgba(192,132,252,0.08)", borderRadius: 16, padding: 20, transition: "all 0.3s ease", height: "100%" }}>
                  <div style={{ width: 36, height: 36, background: "rgba(192,132,252,0.1)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                    <Icon size={16} color="#C084FC" strokeWidth={1.8} />
                  </div>
                  <div className="font-heading" style={{ fontWeight: 600, fontSize: 14, color: "#F5F3FF", marginBottom: 5 }}>{system}</div>
                  <p className="font-sans" style={{ fontSize: 12, color: "#9B8EC4", lineHeight: 1.6 }}>{impact}</p>
                </div>
              ))}
            </AnimatedGrid>

            {/* Right: quote block */}
            <AnimatedDiv from="right" delay={0.2}>
              <div style={{ background: "#0A0B1E", border: "1px solid rgba(192,132,252,0.1)", borderRadius: 24, padding: 40 }}>
                <div className="font-heading" style={{ fontSize: 120, fontWeight: 700, color: "rgba(192,132,252,0.08)", lineHeight: 0.8, marginBottom: 8, userSelect: "none" }}>&ldquo;</div>
                <p className="font-heading" style={{ fontSize: 20, fontStyle: "italic", fontWeight: 500, color: "#F5F3FF", lineHeight: 1.65, marginBottom: 24 }}>
                  Sleep is the single most effective thing we can do to reset our brain and body health each day.
                  Neglect sleep and diet, exercise, and mental health all suffer.
                </p>
                <p className="font-sans" style={{ fontSize: 14, color: "#9B8EC4" }}>- Sleep science research consensus</p>
                <div style={{ borderTop: "1px solid rgba(192,132,252,0.1)", margin: "24px 0" }} />
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <ExternalLink size={12} color="#5B5280" strokeWidth={1.8} />
                  <span className="font-sans" style={{ fontSize: 13, color: "#5B5280" }}>
                    Based on NSF research -{" "}
                    <a href="https://www.thensf.org" target="_blank" rel="noopener noreferrer" className="nsf-text-link" style={{ color: "#A78BFA", textDecoration: "none" }}>thensf.org</a>
                  </span>
                </div>
              </div>
            </AnimatedDiv>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────── SLEEP STAGES */}
      <section style={{ background: "#0A0B1E", padding: "100px 0", borderTop: "1px solid rgba(192,132,252,0.06)" }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <SectionHeader
            eyebrow="✦ Sleep Architecture"
            headline="What happens during each stage of sleep."
            accentPhrase="stage of sleep."
            sub="Sleep is not a uniform state. Your brain cycles through distinct stages throughout the night - each serving a specific biological purpose."
          />
          <StageTabs />
        </div>
      </section>

      {/* ──────────────────────────── DEPRIVATION TIMELINE */}
      <section style={{ background: "#0F1128", padding: "100px 0", borderTop: "1px solid rgba(192,132,252,0.06)" }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <SectionHeader
            eyebrow="✦ The Cost of Poor Sleep"
            headline="What happens to your body when you don't sleep enough."
            accentPhrase="sleep enough."
            sub="Sleep deprivation does not just make you tired. The effects are systemic, progressive, and in many cases, cumulative."
            subWidth={480}
          />
          <DeprivationTimeline />
        </div>
      </section>

      {/* ────────────────────────── NSF RESEARCH HIGHLIGHTS */}
      <section style={{ background: "#0A0B1E", padding: "100px 0", borderTop: "1px solid rgba(192,132,252,0.06)" }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <SectionHeader
            eyebrow="✦ The Research"
            headline="What science has discovered about sleep in recent years."
            accentPhrase="recent years."
          />

          <AnimatedGrid className="research-cards-grid">
            {RESEARCH_CARDS.map((card) => {
              const parts = card.finding.split(/\*\*(.*?)\*\*/g);
              return (
                <div key={card.category} className="research-card" style={{ background: "#111236", border: "1px solid rgba(192,132,252,0.08)", borderRadius: 20, padding: 28, display: "flex", flexDirection: "column", position: "relative", overflow: "hidden", transition: "all 0.3s ease", height: "100%" }}>
                  <div style={{ position: "absolute", top: 16, right: 20, fontSize: 80, fontFamily: "var(--font-nunito), sans-serif", fontWeight: 700, color: "rgba(192,132,252,0.05)", lineHeight: 1, pointerEvents: "none", userSelect: "none" }}>&ldquo;</div>
                  <span className="font-sans" style={{ background: "rgba(192,132,252,0.08)", border: "1px solid rgba(192,132,252,0.12)", color: "#7C6FA0", borderRadius: 999, fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.06em", padding: "3px 10px", display: "inline-block", marginBottom: 16 }}>
                    {card.category}
                  </span>
                  <p className="font-sans" style={{ fontSize: 15, color: "#9B8EC4", lineHeight: 1.8, flex: 1, marginBottom: 20 }}>
                    {parts.map((p, j) => j % 2 === 1 ? <span key={j} style={{ color: "#F5F3FF", fontWeight: 500 }}>{p}</span> : p)}
                  </p>
                  <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid rgba(192,132,252,0.06)", display: "flex", alignItems: "center", gap: 6 }}>
                    <ExternalLink size={11} color="#5B5280" strokeWidth={1.8} />
                    <a href={card.url} target="_blank" rel="noopener noreferrer" className="font-sans nsf-text-link" style={{ fontSize: 11, color: "#7C6FA0", textDecoration: "none" }}>{card.source}</a>
                  </div>
                </div>
              );
            })}
          </AnimatedGrid>
        </div>
      </section>

      {/* ───────────────────────────────── AGE TABLE */}
      <section style={{ background: "#0F1128", padding: "100px 0", borderTop: "1px solid rgba(192,132,252,0.06)" }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <SectionHeader
            eyebrow="✦ Sleep Recommendations"
            headline="How much sleep does your age group need?"
            accentPhrase="age group need?"
            sub="The National Sleep Foundation recommendations by age group - based on extensive research into what different life stages require."
            subWidth={480}
          />

          <AnimatedDiv style={{ maxWidth: 800, margin: "56px auto 0" }}>
            <div style={{ background: "#111236", border: "1px solid rgba(192,132,252,0.1)", borderRadius: 24, overflow: "hidden" }}>
              {/* Header */}
              <div style={{ background: "rgba(192,132,252,0.06)", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", padding: "18px 28px", borderBottom: "1px solid rgba(192,132,252,0.1)" }}>
                {["Age Group", "Recommended Hours", "May Be Appropriate"].map((h) => (
                  <span key={h} className="font-sans" style={{ fontSize: 12, color: "#5B5280", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</span>
                ))}
              </div>
              {/* Rows */}
              {AGE_ROWS.map((row, i) => (
                <div key={row.group} className="age-table-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", padding: "16px 28px", borderBottom: i < AGE_ROWS.length - 1 ? "1px solid rgba(192,132,252,0.05)" : "none", alignItems: "center", background: row.highlight ? "rgba(192,132,252,0.04)" : "transparent", borderLeft: row.highlight ? "3px solid #C084FC" : "3px solid transparent", transition: "background 0.2s ease" }}>
                  <span className="font-heading" style={{ fontSize: 14, fontWeight: row.highlight ? 700 : 600, color: "#F5F3FF" }}>{row.group}</span>
                  <span className="font-heading" style={{ fontSize: 16, fontWeight: 700, color: row.highlight ? "#C084FC" : "#A78BFA" }}>{row.recommended}</span>
                  <span className="font-sans" style={{ fontSize: 14, color: "#9B8EC4" }}>{row.appropriate}</span>
                </div>
              ))}
            </div>
            <p className="font-sans" style={{ textAlign: "center", fontSize: 12, color: "#5B5280", marginTop: 20 }}>
              Source: National Sleep Foundation Sleep Duration Recommendations -{" "}
              <a href="https://www.thensf.org/guidelines/" target="_blank" rel="noopener noreferrer" className="nsf-text-link" style={{ color: "#A78BFA", textDecoration: "none" }}>View full guidelines →</a>
            </p>
          </AnimatedDiv>
        </div>
      </section>

      {/* ─────────────────────── INGREDIENT SCIENCE (Section 7) */}
      <IngredientSection />

      {/* ──────────────────────────── FURTHER READING */}
      <section style={{ background: "#0F1128", padding: "100px 0", borderTop: "1px solid rgba(192,132,252,0.06)" }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <AnimatedDiv style={{ textAlign: "center" }}>
            <div className="font-sans" style={{ fontSize: 11, color: "#A78BFA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16 }}>✦ Explore Further</div>
            <h2 className="font-heading" style={{ fontWeight: 600, fontSize: "clamp(28px, 3.5vw, 40px)", color: "#F5F3FF" }}>Go deeper on sleep science.</h2>
          </AnimatedDiv>

          <div className="further-reading-grid">
            {/* Our articles */}
            <AnimatedDiv from="left" delay={0.1}>
              <h3 className="font-heading" style={{ fontSize: 18, fontWeight: 600, color: "#F5F3FF", marginBottom: 20 }}>From the MelloLeaf Blog</h3>
              {posts.map((post, i) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="related-article-link"
                  style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: i < posts.length - 1 ? "1px solid rgba(192,132,252,0.06)" : "none", textDecoration: "none", transition: "transform 0.2s ease" }}>
                  <div style={{ width: 48, height: 48, borderRadius: 10, background: "linear-gradient(135deg, #1a1535, #0d1020)", flexShrink: 0 }} />
                  <div>
                    <div className="font-heading" style={{ fontSize: 13, fontWeight: 600, color: "#F5F3FF", lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const, overflow: "hidden" }}>{post.title}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
                      <Clock size={10} color="#5B5280" strokeWidth={1.8} />
                      <span className="font-sans" style={{ fontSize: 11, color: "#5B5280" }}>{post.readingTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </AnimatedDiv>

            {/* NSF resources */}
            <AnimatedDiv from="right" delay={0.2}>
              <h3 className="font-heading" style={{ fontSize: 18, fontWeight: 600, color: "#F5F3FF", marginBottom: 20 }}>From the National Sleep Foundation</h3>
              {NSF_LINKS.map((link, i) => (
                <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="nsf-resource-link"
                  style={{ display: "flex", gap: 12, alignItems: "center", padding: "14px 0", borderBottom: i < NSF_LINKS.length - 1 ? "1px solid rgba(192,132,252,0.06)" : "none", textDecoration: "none", transition: "transform 0.2s ease" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(192,132,252,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <ExternalLink size={14} color="#A78BFA" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="font-heading" style={{ fontSize: 14, fontWeight: 600, color: "#F5F3FF" }}>{link.title}</div>
                    <div className="font-sans" style={{ fontSize: 11, color: "#5B5280", marginTop: 3 }}>{link.url.replace("https://", "")}</div>
                  </div>
                </a>
              ))}
            </AnimatedDiv>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────── CTA */}
      <section style={{ background: "#08091A", padding: "100px 0", borderTop: "1px solid rgba(192,132,252,0.06)" }}>
        <div className="max-w-[800px] mx-auto px-6 md:px-12" style={{ textAlign: "center" }}>
          <AnimatedDiv>
            <h2 className="font-heading" style={{ fontWeight: 700, fontSize: "clamp(28px, 4.5vw, 48px)", color: "#F5F3FF", lineHeight: 1.2, letterSpacing: "-0.02em" }}>
              Now you know the science.
              <br /><span style={{ color: "#C084FC" }}>Time to experience the difference.</span>
            </h2>
            <p className="font-sans" style={{ fontSize: 17, color: "#9B8EC4", marginTop: 16, marginBottom: 40, lineHeight: 1.8 }}>
              Melly combines the most effective natural sleep ingredients at the doses that science actually
              supports. Try it from the night it launches.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/product" className="font-heading science-cta-primary"
                style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#C084FC", color: "#0A0B1E", borderRadius: 999, padding: "14px 28px", fontSize: 15, fontWeight: 700, textDecoration: "none", transition: "background 0.2s ease" }}>
                Notify me at launch →
              </Link>
              <Link href="/sleep-quiz" className="font-heading ghost-cta"
                style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "transparent", color: "#9B8EC4", borderRadius: 999, padding: "14px 28px", fontSize: 15, fontWeight: 600, textDecoration: "none", border: "1px solid rgba(192,132,252,0.2)", transition: "all 0.2s ease" }}>
                Take the Sleep Quiz →
              </Link>
            </div>
          </AnimatedDiv>
        </div>
      </section>

    </main>
  );
}
