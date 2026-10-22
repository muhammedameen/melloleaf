import type { Metadata } from "next";
import Link from "next/link";
import {
  Moon, Wind, Flower2, Sun,
  Leaf, Shield, FlaskConical, Check,
  Target, Eye, X, ArrowRight,
} from "lucide-react";
import AnimatedDiv from "@/components/science/AnimatedDiv";
import AnimatedGrid from "@/components/science/AnimatedGrid";
import IngredientCard from "@/components/ingredients/IngredientCard";
import type { IngredientCardData } from "@/components/ingredients/IngredientCard";

export const metadata: Metadata = {
  title: "Ingredients | What Is Inside Every Melly · MelloLeaf Wellness",
  description:
    "A complete breakdown of every ingredient in Melly - what it is, why it is there, what the science says, and exactly how much of it you are getting in every gummy.",
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const SUPPLEMENT_ROWS = [
  { name: "Melatonin", dose: "3mg", dv: "*" },
  { name: "Ashwagandha (KSM-66)", dose: "200mg", dv: "*" },
  { name: "Chamomile Extract", dose: "150mg", dv: "*" },
  { name: "Vitamin B6", dose: "2mg", dv: "167%" },
];

const PROMISE_BADGES = [
  { icon: <Leaf size={13} color="#C084FC" />, label: "No artificial colors" },
  { icon: <Shield size={13} color="#C084FC" />, label: "No synthetic sedatives" },
  { icon: <FlaskConical size={13} color="#C084FC" />, label: "FSSAI licensed" },
  { icon: <Check size={13} color="#C084FC" />, label: "Vegan & vegetarian" },
];

const PHILOSOPHY_PRINCIPLES = [
  {
    icon: <FlaskConical size={18} color="#C084FC" />,
    title: "Evidence first",
    body: "If there is not strong clinical evidence for an ingredient at a specific dose, it does not go in Melly.",
  },
  {
    icon: <Target size={18} color="#C084FC" />,
    title: "Purposeful dosing",
    body: "Every dose is chosen based on what the research shows works - not what looks impressive on a label.",
  },
  {
    icon: <Eye size={18} color="#C084FC" />,
    title: "Full disclosure",
    body: "We tell you every ingredient, every dose, and exactly why it is there. No proprietary blends. No hidden additives.",
  },
];

const INGREDIENTS: IngredientCardData[] = [
  {
    number: "01",
    name: "Melatonin",
    scientific: "N-acetyl-5-methoxytryptamine",
    dose: "3mg",
    color: "#C084FC",
    icon: <Moon size={36} color="#C084FC" strokeWidth={1.2} />,
    image: "/images/melatonin.jpeg",
    whatItIs:
      "Melatonin is a hormone produced naturally by the pineal gland in your brain. It is your body's primary sleep signal - when darkness falls, melatonin rises, and your body begins its transition toward sleep.",
    howItWorks:
      "Melatonin binds to MT1 and MT2 receptors in the suprachiasmatic nucleus - your brain's master circadian clock. This binding reduces alertness and lowers core body temperature, initiating the physiological cascade that leads to sleep onset.",
    sleepBenefit:
      "Reduces time to fall asleep - typically by 7 to 34 minutes depending on the individual and their baseline sleep timing.",
    theScience:
      "A 2013 meta-analysis of 19 randomised controlled trials found melatonin supplementation significantly reduced sleep onset time and increased total sleep time. Effects were most pronounced in people with delayed sleep phase disorder.",
    whyThisDose:
      "3mg is at the top of the optimal physiological range. Research consistently shows that doses above 3–5mg do not produce better results and may actually reduce receptor sensitivity over time. Less is more with melatonin.",
    references: [
      "Ferracioli-Oda E et al. (2013). Meta-Analysis: Melatonin for the Treatment of Primary Sleep Disorders. PLOS ONE.",
      "Brzezinski A et al. (2005). Effects of exogenous melatonin on sleep: a meta-analysis. Sleep Medicine Reviews.",
      "Buscemi N et al. (2005). The efficacy and safety of exogenous melatonin for primary sleep disorders. Journal of General Internal Medicine.",
    ],
  },
  {
    number: "02",
    name: "Ashwagandha Extract",
    scientific: "Withania somnifera (KSM-66)",
    dose: "200mg",
    color: "#A78BFA",
    icon: <Wind size={36} color="#A78BFA" strokeWidth={1.2} />,
    image: "/images/Ashwagandha.jpeg",
    whatItIs:
      "Ashwagandha is an adaptogenic herb from the Ayurvedic tradition, used for over 3,000 years to reduce stress and improve vitality. KSM-66 is the most clinically studied full-spectrum ashwagandha root extract, standardised for withanolide content.",
    howItWorks:
      "Ashwagandha modulates the hypothalamic-pituitary-adrenal (HPA) axis - the hormonal system that controls your body's stress response. By reducing cortisol production, it lowers the physiological arousal that prevents deep sleep entry and causes night waking.",
    sleepBenefit:
      "Improves sleep quality, reduces night waking, and increases time in deep sleep stages by lowering cortisol-driven arousal.",
    theScience:
      "A double-blind, randomised, placebo-controlled trial (Langade et al., 2019) found that KSM-66 ashwagandha significantly improved sleep quality, sleep onset latency, and morning alertness after 8 weeks. Sleep efficiency improved by 6% in the treatment group.",
    whyThisDose:
      "200mg per gummy provides a meaningful dose within the range used in clinical studies (300–600mg daily for 2 gummies). This is sufficient to produce cortisol reduction without causing daytime sedation or interfering with natural energy levels.",
    references: [
      "Langade D et al. (2019). Efficacy and Safety of Ashwagandha Root Extract in Insomnia and Anxiety. Cureus.",
      "Pratte MA et al. (2014). An Alternative Treatment for Anxiety: A Systematic Review of Human Trial Results Reported for the Ayurvedic Herb Ashwagandha. Journal of Alternative and Complementary Medicine.",
    ],
  },
  {
    number: "03",
    name: "Chamomile Extract",
    scientific: "Matricaria chamomilla (standardised apigenin)",
    dose: "150mg",
    color: "#E879F9",
    icon: <Flower2 size={36} color="#E879F9" strokeWidth={1.2} />,
    image: "/images/Chamomile_flowers.jpeg",
    whatItIs:
      "Chamomile is one of the most widely consumed medicinal herbs in the world, with a history of use as a sleep and anxiety remedy spanning thousands of years. The extract is standardised for apigenin - the active flavonoid responsible for its calming effects.",
    howItWorks:
      "Apigenin binds to GABA-A receptors in the brain - the same receptors targeted by benzodiazepines and many prescription sleep medications. This binding produces a natural calming and mild sedative effect without the dependency, tolerance, or next-day impairment associated with pharmaceutical options.",
    sleepBenefit:
      "Reduces anxiety-related wakefulness, eases the transition into sleep, and reduces the frequency of night waking - particularly in people whose sleep difficulties are stress or anxiety-related.",
    theScience:
      "A randomised controlled trial (Hieu et al., 2019) found chamomile extract significantly improved sleep quality in older adults after 4 weeks. Sleep efficiency and sleep problem scores both improved significantly versus placebo.",
    whyThisDose:
      "150mg of standardised chamomile extract provides a clinically relevant dose of apigenin. This level produces meaningful GABA-A receptor activity without causing excessive sedation that could impair natural sleep architecture.",
    references: [
      "Hieu TH et al. (2019). Therapeutic efficacy and safety of chamomile for state anxiety, generalised anxiety disorder, insomnia, and sleep quality. Phytotherapy Research.",
      "Zick SM et al. (2011). Preliminary examination of the efficacy and safety of a standardised chamomile extract for chronic primary insomnia. BMC Complementary and Alternative Medicine.",
    ],
  },
  {
    number: "04",
    name: "Vitamin B6",
    scientific: "Pyridoxine hydrochloride",
    dose: "2mg",
    color: "#5DCAA5",
    icon: <Sun size={36} color="#5DCAA5" strokeWidth={1.2} />,
    image: "/images/vitaminb6.jpeg",
    whatItIs:
      "Vitamin B6 is a water-soluble vitamin essential for over 100 enzymatic reactions in the body. In the context of sleep, it plays a critical role as a cofactor in the biosynthesis pathway that produces both serotonin and melatonin from tryptophan.",
    howItWorks:
      "B6 supports the conversion of tryptophan to 5-HTP to serotonin, and subsequently to melatonin. By ensuring this pathway runs efficiently, B6 supports your body's own melatonin production and complements the supplemental melatonin in Melly.",
    sleepBenefit:
      "Supports clear-headed wake-up by aiding natural sleep cycle completion and reducing the residual sedation that other sleep supplements can cause.",
    theScience:
      "Vitamin B6 has been shown to increase dream vividness and recall - a reliable proxy for enhanced REM sleep activity. Additionally, its role in serotonin synthesis supports the mood and cognitive clarity associated with well-rested mornings.",
    whyThisDose:
      "2mg provides 167% of the daily recommended value - a safe and effective amount. B6 toxicity requires very high long-term doses (above 200mg daily) making this level completely safe for nightly use.",
    references: [
      "Ebben M et al. (2002). Effects of Pyridoxine on Dreaming: A Preliminary Study. Perceptual and Motor Skills.",
      "National Sleep Foundation - Vitamin B6 and Sleep Quality. thensf.org/sleep-health-topics/",
    ],
  },
];

const EXCLUSIONS = [
  { name: "Diphenhydramine", reason: "An antihistamine used in many OTC sleep aids. Creates dependency, causes severe morning grogginess, and loses effectiveness within days." },
  { name: "Benzodiazepines", reason: "Prescription sedatives with high dependency risk. Suppress REM sleep and cause withdrawal symptoms on stopping." },
  { name: "Artificial colors", reason: "No functional benefit and potential sensitivities in some people. We use natural grape skin extract instead." },
  { name: "Artificial flavors", reason: "Replaced entirely with natural mixed berry flavoring. Better taste, cleaner formula." },
  { name: "Gelatin", reason: "Animal-derived. Replaced with pectin - a plant-based alternative that produces the same gummy texture." },
  { name: "Proprietary blends", reason: "A way of hiding ingredient doses. Every dose in Melly is fully disclosed. No exceptions." },
  { name: "Valerian root", reason: "Despite popularity, clinical evidence is inconsistent. We chose ingredients with stronger and more reliable evidence." },
  { name: "High-dose melatonin (5mg+)", reason: "Higher doses do not improve outcomes and reduce receptor sensitivity over time. 3mg is the optimal dose." },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function IngredientsPage() {
  return (
    <main style={{ background: "#0A0B1E", minHeight: "100vh" }}>

      {/* ── SECTION 1: HERO ────────────────────────────────────────────── */}
      <section
        style={{
          background: "#0A0B1E",
          padding: "140px 0 100px",
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid rgba(192,132,252,0.06)",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            right: -100,
            transform: "translateY(-50%)",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(192,132,252,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        {/* Scattered stars */}
        {[
          { top: "15%", left: "8%" }, { top: "70%", left: "5%" },
          { top: "30%", left: "45%" }, { top: "80%", left: "35%" },
          { top: "20%", right: "30%" }, { top: "60%", right: "15%" },
          { top: "45%", left: "20%" }, { top: "10%", right: "10%" },
        ].map((star, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: i % 2 === 0 ? 3 : 2,
              height: i % 2 === 0 ? 3 : 2,
              borderRadius: "50%",
              background: "rgba(192,132,252,0.4)",
              pointerEvents: "none",
              ...star,
            }}
          />
        ))}

        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="ingredients-hero-grid">
            {/* Left */}
            <AnimatedDiv from="left">
              <div
                className="font-sans"
                style={{ fontSize: 11, color: "#A78BFA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 20 }}
              >
                ✦ Full Transparency
              </div>
              <h1 className="font-heading" style={{ fontWeight: 700, fontSize: "clamp(36px, 4.5vw, 56px)", color: "#F5F3FF", lineHeight: 1.1, margin: 0 }}>
                Every ingredient.<br />
                Every dose.<br />
                <span style={{ color: "#C084FC" }}>No secrets.</span>
              </h1>
              <p className="font-sans" style={{ fontSize: 16, color: "#9B8EC4", maxWidth: 440, marginTop: 24, lineHeight: 1.8 }}>
                We believe you have a right to know exactly what you are putting in your body and why. Here is a complete breakdown of every ingredient in Melly - with the science behind each one and the exact dose you are getting.
              </p>

              {/* Promise badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 32 }}>
                {PROMISE_BADGES.map((badge) => (
                  <div
                    key={badge.label}
                    className="font-sans"
                    style={{
                      background: "#111236",
                      border: "1px solid rgba(192,132,252,0.1)",
                      borderRadius: 12,
                      padding: "10px 16px",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: 12,
                      color: "#9B8EC4",
                      fontWeight: 500,
                    }}
                  >
                    {badge.icon}
                    {badge.label}
                  </div>
                ))}
              </div>
            </AnimatedDiv>

            {/* Right: Supplement Facts Card */}
            <AnimatedDiv from="right" delay={0.2}>
              <div
                style={{
                  background: "#111236",
                  border: "1px solid rgba(192,132,252,0.15)",
                  borderRadius: 24,
                  overflow: "hidden",
                }}
              >
                {/* Card header */}
                <div
                  style={{
                    background: "rgba(192,132,252,0.08)",
                    padding: "20px 24px",
                    borderBottom: "2px solid rgba(192,132,252,0.15)",
                  }}
                >
                  <div className="font-heading" style={{ fontSize: 18, fontWeight: 700, color: "#F5F3FF" }}>
                    Supplement Facts
                  </div>
                  <div className="font-sans" style={{ fontSize: 13, color: "#9B8EC4", marginTop: 4 }}>
                    Serving size: 1–2 gummies
                  </div>
                  <div className="font-sans" style={{ fontSize: 13, color: "#9B8EC4" }}>
                    Servings per container: 10
                  </div>
                </div>

                {/* Unified table grid - single grid so all columns align */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 80px 52px",
                    padding: "0 24px",
                    borderBottom: "1px solid rgba(192,132,252,0.1)",
                  }}
                >
                  {/* Header cells */}
                  {["Ingredient", "Per Gummy", "% DV"].map((col, i) => (
                    <div
                      key={col}
                      className="font-sans"
                      style={{
                        fontSize: 11,
                        color: "#5B5280",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        fontWeight: 600,
                        textAlign: i > 0 ? "right" : "left",
                        padding: "12px 0",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {col}
                    </div>
                  ))}

                  {/* Data rows - each row's 3 cells sit in the same shared columns */}
                  {SUPPLEMENT_ROWS.map((row) => (
                    <>
                      <div
                        key={`${row.name}-name`}
                        className="font-heading supp-facts-row"
                        style={{
                          fontSize: 14,
                          fontWeight: 600,
                          color: "#F5F3FF",
                          padding: "14px 0",
                          borderTop: "1px solid rgba(192,132,252,0.05)",
                          alignSelf: "center",
                          transition: "background 0.2s",
                        }}
                      >
                        {row.name}
                      </div>
                      <div
                        key={`${row.name}-dose`}
                        className="font-heading"
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: "#C084FC",
                          textAlign: "right",
                          padding: "14px 0",
                          borderTop: "1px solid rgba(192,132,252,0.05)",
                          alignSelf: "center",
                        }}
                      >
                        {row.dose}
                      </div>
                      <div
                        key={`${row.name}-dv`}
                        className="font-sans"
                        style={{
                          fontSize: 13,
                          color: "#9B8EC4",
                          textAlign: "right",
                          padding: "14px 0",
                          borderTop: "1px solid rgba(192,132,252,0.05)",
                          alignSelf: "center",
                        }}
                      >
                        {row.dv}
                      </div>
                    </>
                  ))}
                </div>

                {/* Footer */}
                <div style={{ padding: "16px 24px" }}>
                  <p className="font-sans" style={{ fontSize: 11, color: "#5B5280", lineHeight: 1.6, margin: 0 }}>
                    * Daily value not established.<br />
                    &dagger; Not evaluated as disease claims.
                  </p>
                </div>

                {/* Other ingredients */}
                <div style={{ padding: "16px 24px", borderTop: "1px solid rgba(192,132,252,0.08)" }}>
                  <p className="font-sans" style={{ fontSize: 12, color: "#5B5280", lineHeight: 1.7, margin: 0 }}>
                    <strong style={{ color: "#7C6FA0" }}>Other ingredients:</strong> Glucose syrup, Sugar, Pectin, Citric acid, Natural flavouring (Mixed Berry), Natural colouring (Grape skin extract).
                  </p>
                </div>
              </div>
            </AnimatedDiv>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: PHILOSOPHY ──────────────────────────────────────── */}
      <section
        style={{
          background: "#0F1128",
          padding: "80px 0",
          borderTop: "1px solid rgba(192,132,252,0.06)",
          borderBottom: "1px solid rgba(192,132,252,0.06)",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <AnimatedDiv style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
            <div
              className="font-sans"
              style={{ fontSize: 11, color: "#A78BFA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16 }}
            >
              ✦ Our Formulation Philosophy
            </div>
            <h2 className="font-heading" style={{ fontWeight: 600, fontSize: "clamp(30px, 4vw, 44px)", color: "#F5F3FF", lineHeight: 1.15, margin: 0 }}>
              We chose four ingredients.<br />
              <span style={{ color: "#C084FC" }}>Not fourteen.</span>
            </h2>
            <p className="font-sans" style={{ fontSize: 16, color: "#9B8EC4", lineHeight: 1.85, marginTop: 20 }}>
              Most supplement brands add ten to fifteen ingredients to their formula. They do this to make the product look impressive on paper - not because every ingredient is necessary or effective at the dose provided.
            </p>
            <p className="font-sans" style={{ fontSize: 16, color: "#9B8EC4", lineHeight: 1.85, marginTop: 16 }}>
              Melly has four ingredients. Each one is chosen because it has the strongest clinical evidence for a specific sleep benefit. Each one is dosed at a level that the research supports. Nothing is added for appearance. Nothing is left out to cut costs.
            </p>
          </AnimatedDiv>

          <AnimatedGrid className="ingredients-philosophy-grid" style={{ marginTop: 40 }}>
            {PHILOSOPHY_PRINCIPLES.map((p) => (
              <div
                key={p.title}
                style={{
                  background: "#0A0B1E",
                  border: "1px solid rgba(192,132,252,0.08)",
                  borderRadius: 16,
                  padding: 24,
                  textAlign: "center",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "rgba(192,132,252,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px",
                  }}
                >
                  {p.icon}
                </div>
                <div className="font-heading" style={{ fontSize: 16, fontWeight: 600, color: "#F5F3FF", marginBottom: 8 }}>
                  {p.title}
                </div>
                <p className="font-sans" style={{ fontSize: 13, color: "#9B8EC4", lineHeight: 1.65, margin: 0 }}>
                  {p.body}
                </p>
              </div>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* ── SECTION 3: DEEP DIVE ───────────────────────────────────────── */}
      <section
        style={{
          background: "#0A0B1E",
          padding: "100px 0",
          borderTop: "1px solid rgba(192,132,252,0.06)",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <AnimatedDiv style={{ textAlign: "center", marginBottom: 56 }}>
            <div
              className="font-sans"
              style={{ fontSize: 11, color: "#A78BFA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16 }}
            >
              ✦ The Full Breakdown
            </div>
            <h2 className="font-heading" style={{ fontWeight: 600, fontSize: "clamp(32px, 4vw, 48px)", color: "#F5F3FF", lineHeight: 1.15, margin: 0 }}>
              Every ingredient,{" "}
              <span style={{ color: "#C084FC" }}>explained.</span>
            </h2>
          </AnimatedDiv>

          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {INGREDIENTS.map((ing, i) => (
              <IngredientCard key={ing.number} ingredient={ing} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: NOT IN MELLY ────────────────────────────────────── */}
      <section
        style={{
          background: "#0F1128",
          padding: "80px 0",
          borderTop: "1px solid rgba(192,132,252,0.06)",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <AnimatedDiv style={{ textAlign: "center", marginBottom: 48 }}>
            <div
              className="font-sans"
              style={{ fontSize: 11, color: "#A78BFA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16 }}
            >
              ✦ What We Left Out
            </div>
            <h2 className="font-heading" style={{ fontWeight: 600, fontSize: "clamp(30px, 4vw, 44px)", color: "#F5F3FF", lineHeight: 1.15, margin: 0 }}>
              What is NOT in Melly<br />
              <span style={{ color: "#C084FC" }}>is just as important.</span>
            </h2>
            <p className="font-sans" style={{ fontSize: 17, color: "#9B8EC4", maxWidth: 480, margin: "20px auto 0", lineHeight: 1.8 }}>
              We made deliberate choices about what to exclude - and we think you should know about them.
            </p>
          </AnimatedDiv>

          <AnimatedGrid className="ingredients-exclusions-grid">
            {EXCLUSIONS.map((ex) => (
              <div
                key={ex.name}
                style={{
                  background: "#0A0B1E",
                  border: "1px solid rgba(255,100,100,0.08)",
                  borderRadius: 16,
                  padding: 20,
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    flexShrink: 0,
                    background: "rgba(255,100,100,0.08)",
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <X size={14} color="rgba(255,100,100,0.7)" />
                </div>
                <div>
                  <div className="font-heading" style={{ fontSize: 14, fontWeight: 600, color: "#F5F3FF", marginBottom: 4 }}>
                    {ex.name}
                  </div>
                  <p className="font-sans" style={{ fontSize: 12, color: "#5B5280", lineHeight: 1.55, margin: 0 }}>
                    {ex.reason}
                  </p>
                </div>
              </div>
            ))}
          </AnimatedGrid>
        </div>
      </section>

      {/* ── SECTION 5: CTA ─────────────────────────────────────────────── */}
      <section style={{ background: "#08091A", padding: "100px 0" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
          <AnimatedDiv>
            <h2 className="font-heading" style={{ fontWeight: 700, fontSize: "clamp(32px, 4vw, 48px)", color: "#F5F3FF", lineHeight: 1.1, margin: 0 }}>
              Now you know exactly<br />
              <span style={{ color: "#C084FC" }}>what is in every Melly.</span>
            </h2>
            <p className="font-sans" style={{ fontSize: 17, color: "#9B8EC4", marginTop: 16, marginBottom: 40, lineHeight: 1.8 }}>
              Four ingredients. Clinically studied doses. Full transparency. No secrets.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href="/product"
                className="font-heading ingredients-cta-primary"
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
                Notify me at launch <ArrowRight size={16} />
              </Link>
              <Link
                href="/sleep-science"
                className="font-heading ingredients-cta-secondary"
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
                  transition: "border-color 0.2s",
                }}
              >
                Read the science →
              </Link>
            </div>
          </AnimatedDiv>
        </div>
      </section>
    </main>
  );
}
