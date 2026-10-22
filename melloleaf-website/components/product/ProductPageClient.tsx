"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Moon,
  Wind,
  Flower2,
  Sun,
  ChevronDown,
  Lock,
  ShieldCheck,
  Award,
  Leaf,
  AlertCircle,
  Info,
  Waves,
  Brain,
  Shield,
  Heart,
  Clock,
  FlaskConical,
  Check,
  X,
  Package,
  Globe,
  CheckCircle2,
} from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────────────

const THUMBNAILS = [
  { src: "/images/melly_hero.jpeg", alt: "Melly Natural Sleep Gummies" },
  { src: "/images/gummy-only.png", alt: "Melly gummies close-up" },
  { src: "/images/melly_in_hand.jpeg", alt: "Melly in hand" },
];

// Platform logos are in /public/images/
// Download official logos and save as PNG files in /public/images/platforms/:
//   amazon.png - Amazon India logo
//   flipkart.png - Flipkart logo
//   blinkit.png - Blinkit logo
//   zepto.png - Zepto logo
//   swiggy.png - Swiggy Instamart logo
// The next/image tags below are ready - replace letter fallbacks once logos are added.

const PLATFORMS = [
  {
    name: "Amazon",
    src: "/images/amazon.png",
    bg: "rgba(255,153,0,0.12)",
    fallbackColor: "rgba(255,153,0,0.8)",
    fallbackLetter: "a",
    fallbackFont: "Georgia, serif",
  },
  {
    name: "Flipkart",
    src: "/images/flipkart.png",
    bg: "rgba(47,116,255,0.12)",
    fallbackColor: "rgba(47,116,255,0.8)",
    fallbackLetter: "F",
    fallbackFont: "'Arial Black', Arial, sans-serif",
  },
  {
    name: "Blinkit",
    src: "/images/blinkit.png",
    bg: "rgba(255,204,0,0.12)",
    fallbackColor: "rgba(255,204,0,0.8)",
    fallbackLetter: "⚡",
    fallbackFont: "Inter, sans-serif",
  },
  {
    name: "Zepto",
    src: "/images/zepto.png",
    bg: "rgba(148,0,255,0.12)",
    fallbackColor: "rgba(148,0,255,0.8)",
    fallbackLetter: "Z",
    fallbackFont: "'Arial Black', Arial, sans-serif",
  },
  {
    name: "Swiggy",
    src: "/images/swiggy.png",
    bg: "rgba(255,102,0,0.12)",
    fallbackColor: "rgba(255,102,0,0.8)",
    fallbackLetter: "S",
    fallbackFont: "'Arial Black', Arial, sans-serif",
  },
];

const INGREDIENTS = [
  {
    Icon: Moon,
    name: "Melatonin",
    dosage: "3mg per gummy",
    benefit: "Regulates your sleep-wake cycle and signals your brain that it is time to rest.",
    detail:
      "Melatonin is the hormone your brain naturally produces when darkness falls. Supplementing with 3mg helps reinforce this signal especially for people with disrupted sleep schedules or late-night screen exposure.",
  },
  {
    Icon: Wind,
    name: "Ashwagandha Extract",
    dosage: "200mg per gummy",
    benefit: "Reduces cortisol, quiets a racing mind, and helps your body enter a calm state.",
    detail:
      "KSM-66 ashwagandha is the most studied form of this adaptogen. Clinical trials show it reduces cortisol by up to 27% and significantly improves sleep quality scores in adults with stress-related insomnia.",
  },
  {
    Icon: Flower2,
    name: "Chamomile Extract",
    dosage: "150mg per gummy",
    benefit: "Binds to GABA receptors in the brain, producing a natural calming and sedative effect.",
    detail:
      "Chamomile contains apigenin, a flavonoid that binds to benzodiazepine receptors in the brain - the same receptors targeted by prescription sleep medications but without the dependency risk or morning grogginess.",
  },
  {
    Icon: Sun,
    name: "Vitamin B6",
    dosage: "2mg per gummy",
    benefit: "Supports healthy sleep cycles and helps you wake up clear-headed with zero morning grogginess.",
    detail:
      "Vitamin B6 plays a crucial role in converting tryptophan to serotonin and then to melatonin - supporting the full chain of your body's natural sleep chemistry. It also reduces the morning fogginess that other sleep supplements cause.",
  },
];

const SUPPLEMENT_ROWS = [
  { ingredient: "Melatonin", perGummy: "3mg", dv: "*" },
  { ingredient: "Ashwagandha (KSM-66)", perGummy: "200mg", dv: "*" },
  { ingredient: "Chamomile Extract", perGummy: "150mg", dv: "*" },
  { ingredient: "Vitamin B6", perGummy: "2mg", dv: "167%" },
  { ingredient: "Total Sugars", perGummy: "2g", dv: "*" },
];

const HOW_TO_USE_STEPS = [
  {
    title: "30 minutes before bed",
    body: "Take 1 to 2 Melly gummies around 30 minutes before you plan to fall asleep. You can chew them directly - no water needed. They taste like mixed berry.",
  },
  {
    title: "Begin your wind-down",
    body: "Dim your lights, put your phone face-down, and start your wind-down routine. The ingredients in Melly work best when paired with reduced screen time and a consistent bedtime.",
  },
  {
    title: "Let Melly do its work",
    body: "Within 20 to 30 minutes you will feel your mind quieting and your body relaxing. This is melatonin and ashwagandha doing exactly what they are designed to do. Lean into it.",
  },
  {
    title: "Wake up refreshed",
    body: "No alarm-fog. No grogginess. Vitamin B6 supports your natural wake cycle so you emerge from sleep feeling genuinely clear and rested. This is what sleep is supposed to feel like.",
  },
];

const HOW_TO_USE_NOTES = [
  "Do not exceed 2 gummies per day",
  "Not for use by persons under 18 years",
  "Consult a doctor if pregnant, nursing, or on medication",
  "Not intended to replace prescribed sleep medication without medical advice",
];

const BENEFITS = [
  {
    Icon: Moon,
    title: "Fall asleep faster",
    body: "Melatonin and chamomile reduce sleep onset time - most users report falling asleep within 20 to 30 minutes of taking Melly.",
    time: "Works within 20–30 min",
  },
  {
    Icon: Waves,
    title: "Sleep deeper",
    body: "Ashwagandha reduces cortisol allowing your body to reach and sustain deep sleep stages longer - the stages where real recovery happens.",
    time: "Throughout the night",
  },
  {
    Icon: Sun,
    title: "Wake without grogginess",
    body: "Vitamin B6 supports your natural wake cycle. Unlike prescription sleep aids, Melly leaves no next-day sedation or cognitive fog.",
    time: "From your first morning",
  },
  {
    Icon: Brain,
    title: "Sharper days",
    body: "Better sleep directly improves memory consolidation, decision making, and cognitive performance. Sleep better, think better.",
    time: "Cumulative over weeks",
  },
  {
    Icon: Shield,
    title: "Stronger immunity",
    body: "Quality sleep is when your immune system regenerates. Melly users report fewer sick days and faster recovery from illness.",
    time: "After consistent use",
  },
  {
    Icon: Heart,
    title: "Better mood",
    body: "Sleep deprivation is one of the leading causes of anxiety and irritability. Restorative sleep from Melly noticeably improves emotional regulation and mood.",
    time: "From the first week",
  },
];

const FAQS = [
  {
    q: "Is Melly safe to take every night?",
    a: "Yes. Melly is formulated with non-habit forming ingredients at clinically appropriate dosages. You will not develop a dependency. However we recommend cycling off for one week every month to keep your body's natural melatonin production active.",
  },
  {
    q: "How long does it take to work?",
    a: "Most people feel the effects within 20 to 30 minutes of taking Melly. For the full benefits - deeper sleep, no morning grogginess, better overall sleep quality - most users report noticeable improvement within 3 to 5 days of consistent nightly use.",
  },
  {
    q: "Can I take Melly with other supplements or medications?",
    a: "Melly's ingredients are generally well tolerated but if you are taking prescription medications especially sedatives, antidepressants, or blood thinners please consult your doctor before use. Do not combine with alcohol or other sleep aids.",
  },
  {
    q: "What does Melly taste like?",
    a: "Mixed berry. The gummies are soft, chewy, and genuinely delicious - a lot of our early users say it is the most enjoyable part of their bedtime routine.",
  },
  {
    q: "Will I feel groggy the next morning?",
    a: "No. This is one of the things Melly is specifically formulated to avoid. The melatonin dose is carefully calibrated and Vitamin B6 actively supports your natural wake cycle. Most users report feeling more clear-headed in the morning than without Melly.",
  },
  {
    q: "Is Melly suitable for vegetarians and vegans?",
    a: "Yes. Melly uses pectin instead of gelatin so it is 100% vegetarian and vegan friendly. It contains no animal-derived ingredients.",
  },
  {
    q: "What is the minimum age for taking Melly?",
    a: "Melly is intended for adults 18 years and above. It is not suitable for children or teenagers. If you are under 18 please do not use this product.",
  },
  {
    q: "How should I store Melly?",
    a: "Store in a cool dry place away from direct sunlight. Do not refrigerate. Keep out of reach of children. Best consumed before the date printed on the packaging.",
  },
  {
    q: "When will Melly be available?",
    a: "We are launching very soon across major Indian platforms including Amazon, Flipkart, Blinkit, Zepto, and Swiggy Instamart. Sign up for our launch notification above to be the first to know - subscribers also receive an exclusive early-bird discount at launch.",
  },
  {
    q: "What will be the launch price?",
    a: "The indicative launch price for the 10-gummy starter pack is ₹299. Early subscribers will receive a special launch discount. Additional pack sizes will be introduced after the initial launch.",
  },
];

const CERTIFICATES = [
  {
    Icon: ShieldCheck,
    name: "FSSAI Licensed",
    description:
      "Manufactured in an FSSAI licensed facility meeting all Indian food safety standards and regulations.",
    status: "Licensed & Compliant",
  },
  {
    Icon: FlaskConical,
    name: "Lab Tested",
    description:
      "Every batch is tested by a third-party laboratory for purity, potency, and the absence of heavy metals and contaminants.",
    status: "Batch Tested",
  },
  {
    Icon: Leaf,
    name: "Vegan Certified",
    description:
      "No animal-derived ingredients. Pectin-based gummies, 100% plant-sourced, cruelty free.",
    status: "Vegan & Vegetarian",
  },
];

type CompVal = "yes" | "no" | "partial";
const COMPARISON_ROWS: { feature: string; melly: CompVal; prescription: CompVal; other: CompVal }[] = [
  { feature: "Non-habit forming", melly: "yes", prescription: "no", other: "partial" },
  { feature: "No next-day grogginess", melly: "yes", prescription: "no", other: "partial" },
  { feature: "100% natural ingredients", melly: "yes", prescription: "no", other: "partial" },
  { feature: "Clinically studied dosages", melly: "yes", prescription: "yes", other: "partial" },
  { feature: "Vegan friendly", melly: "yes", prescription: "partial", other: "partial" },
  { feature: "No prescription required", melly: "yes", prescription: "no", other: "yes" },
  { feature: "Delicious taste", melly: "yes", prescription: "no", other: "partial" },
  { feature: "FSSAI compliant", melly: "yes", prescription: "yes", other: "partial" },
  { feature: "Free from artificial ingredients", melly: "yes", prescription: "no", other: "partial" },
  { feature: "Affordable for daily use", melly: "yes", prescription: "no", other: "partial" },
];

// ── Sub-components ─────────────────────────────────────────────────────────────

function CompCell({ value, isMelly }: { value: CompVal; isMelly?: boolean }) {
  if (value === "yes")
    return (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Check size={isMelly ? 20 : 16} color={isMelly ? "#C084FC" : "#5B5280"} strokeWidth={2.5} />
      </div>
    );
  if (value === "no")
    return (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <X size={16} color="rgba(255,100,100,0.5)" />
      </div>
    );
  return (
    <div style={{ display: "flex", justifyContent: "center", fontFamily: "Inter,sans-serif", fontSize: 14, color: "#5B5280" }}>
      ~
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export default function ProductPageClient() {
  const [activeThumb, setActiveThumb] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [openFaqs, setOpenFaqs] = useState<Set<number>>(new Set());
  const [expandedIngredient, setExpandedIngredient] = useState<number | null>(null);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notified, setNotified] = useState(false);
  const [notifyError, setNotifyError] = useState('');
  const [isNotifying, setIsNotifying] = useState(false);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
  const [platformErrors, setPlatformErrors] = useState<Set<number>>(new Set());

  const notifyRef = useRef<HTMLInputElement>(null);

  const toggleFaq = (i: number) =>
    setOpenFaqs((prev) => {
      const next = new Set(prev);
      if (next.has(i)) { next.delete(i); } else { next.add(i); }
      return next;
    });

  const handleImageError = (i: number) =>
    setImageErrors((prev) => new Set(prev).add(i));

  const handlePlatformError = (i: number) =>
    setPlatformErrors((prev) => new Set(prev).add(i));

  const scrollToNotify = () =>
    notifyRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });

  const handleNotify = async () => {
    if (!notifyEmail) return;
    setIsNotifying(true);
    setNotifyError('');
    try {
      const res = await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: notifyEmail }),
      });
      if (!res.ok) throw new Error();
      setNotified(true);
    } catch {
      setNotifyError('Please try again.');
    } finally {
      setIsNotifying(false);
    }
  };

  return (
    <>
      {/* ═══════════════════════════════════════════════════
          SECTION 1 - PRODUCT HERO
      ═══════════════════════════════════════════════════ */}
      <section
        style={{
          backgroundColor: "#0A0B1E",
          paddingTop: 100,
          paddingBottom: 80,
        }}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row items-start" style={{ gap: 80 }}>

            {/* ── LEFT: Gallery ── */}
            <motion.div
              className="w-full md:w-1/2 md:sticky md:top-[100px]"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Main image */}
              <div
                style={{
                  background: "#111236",
                  border: "1px solid rgba(192,132,252,0.1)",
                  borderRadius: 28,
                  overflow: "hidden",
                  aspectRatio: "1/1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  marginBottom: 16,
                }}
              >
                {imageErrors.has(activeThumb) ? (
                  <div
                    style={{
                      background: "linear-gradient(135deg, #1a1040 0%, #0f0825 100%)",
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 12,
                    }}
                  >
                    <Package size={48} color="rgba(192,132,252,0.3)" />
                    <span style={{ fontFamily: "Inter,sans-serif", fontSize: 13, color: "#5B5280" }}>
                      Product Image
                    </span>
                  </div>
                ) : (
                  <Image
                    src={THUMBNAILS[activeThumb].src}
                    alt={THUMBNAILS[activeThumb].alt}
                    width={400}
                    height={400}
                    onError={() => handleImageError(activeThumb)}
                    style={{ objectFit: "contain", padding: 32, width: "100%", height: "auto" }}
                  />
                )}
                {/* Coming Soon badge */}
                <div
                  style={{
                    position: "absolute",
                    top: 20,
                    left: 20,
                    background: "#C084FC",
                    borderRadius: 999,
                    padding: "6px 14px",
                    fontFamily: "Inter,sans-serif",
                    fontWeight: 700,
                    fontSize: 11,
                    color: "#0A0B1E",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    boxShadow: "0 0 16px rgba(192,132,252,0.5)",
                  }}
                >
                  Coming Soon
                </div>
              </div>

              {/* Thumbnails */}
              <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                {THUMBNAILS.map((thumb, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveThumb(i)}
                    style={{
                      width: 80,
                      height: 80,
                      borderRadius: 14,
                      background: activeThumb === i ? "rgba(192,132,252,0.08)" : "#111236",
                      border: activeThumb === i
                        ? "1px solid #C084FC"
                        : "1px solid rgba(192,132,252,0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      overflow: "hidden",
                      padding: 8,
                      flexShrink: 0,
                    }}
                    onMouseEnter={(e) => {
                      if (activeThumb !== i)
                        e.currentTarget.style.borderColor = "rgba(192,132,252,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      if (activeThumb !== i)
                        e.currentTarget.style.borderColor = "rgba(192,132,252,0.08)";
                    }}
                  >
                    {imageErrors.has(i) ? (
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: i === 1 ? "rgba(192,132,252,0.08)" : "rgba(192,132,252,0.06)",
                          borderRadius: 8,
                        }}
                      >
                        {i === 1 ? (
                          <Leaf size={24} color="#C084FC" />
                        ) : (
                          <Moon size={24} color="#C084FC" />
                        )}
                      </div>
                    ) : (
                      <Image
                        src={thumb.src}
                        alt={thumb.alt}
                        width={60}
                        height={60}
                        onError={() => handleImageError(i)}
                        style={{ objectFit: "contain", width: "100%", height: "auto" }}
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Trust badges */}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
                {[
                  { Icon: Leaf, text: "100% Natural" },
                  { Icon: ShieldCheck, text: "FSSAI Licensed" },
                  { Icon: Award, text: "Made in India" },
                ].map(({ Icon, text }) => (
                  <div
                    key={text}
                    style={{
                      background: "#111236",
                      border: "1px solid rgba(192,132,252,0.08)",
                      borderRadius: 12,
                      padding: "10px 14px",
                      display: "flex",
                      alignItems: "center",
                      gap: 7,
                      fontFamily: "Inter,sans-serif",
                      fontWeight: 500,
                      fontSize: 12,
                      color: "#9B8EC4",
                    }}
                  >
                    <Icon size={13} color="#C084FC" />
                    {text}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── RIGHT: Product Details ── */}
            <motion.div
              className="w-full md:w-1/2"
              style={{ maxWidth: 520 }}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Brand label */}
              <div
                style={{
                  fontFamily: "Inter,sans-serif",
                  fontWeight: 500,
                  fontSize: 12,
                  color: "#A78BFA",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 8,
                }}
              >
                MelloLeaf Wellness
              </div>

              {/* h1 */}
              <h1
                className="font-heading"
                style={{
                  fontWeight: 700,
                  fontSize: "clamp(36px, 4.5vw, 48px)",
                  color: "#F5F3FF",
                  lineHeight: 1.1,
                  marginBottom: 12,
                }}
              >
                Melly Natural<br />Sleep Gummies
              </h1>

              {/* Tagline */}
              <p
                style={{
                  fontFamily: "Inter,sans-serif",
                  fontStyle: "italic",
                  fontSize: 16,
                  color: "#A78BFA",
                  marginBottom: 24,
                }}
              >
                Fall asleep faster. Sleep deeper. Wake up refreshed.
              </p>

              {/* Launch status indicator */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 24,
                  paddingBottom: 24,
                  borderBottom: "1px solid rgba(192,132,252,0.08)",
                }}
              >
                <div
                  className="live-pulse-dot"
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#C084FC",
                    boxShadow: "0 0 8px rgba(192,132,252,0.7)",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: "Inter,sans-serif",
                    fontWeight: 500,
                    fontSize: 14,
                    color: "#A78BFA",
                  }}
                >
                  Launching soon across India
                </span>
              </div>

              {/* Description */}
              <p
                style={{
                  fontFamily: "Inter,sans-serif",
                  fontSize: 15,
                  color: "#9B8EC4",
                  lineHeight: 1.8,
                  marginBottom: 32,
                }}
              >
                One gummy. Thirty minutes before bed. That is your new sleep ritual. Melly combines the most effective natural sleep ingredients into a single delicious gummy - so you can fall asleep faster, sleep deeper, and wake up feeling genuinely refreshed without any next-day grogginess.
              </p>

              {/* Fixed pack size */}
              <div>
                <div
                  style={{
                    fontFamily: "Inter,sans-serif",
                    fontWeight: 600,
                    fontSize: 13,
                    color: "#F5F3FF",
                    marginBottom: 12,
                  }}
                >
                  Pack Size
                </div>
                <div
                  style={{
                    background: "#111236",
                    border: "1px solid rgba(192,132,252,0.25)",
                    borderRadius: 14,
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "fit-content",
                    minWidth: 200,
                    gap: 20,
                  }}
                >
                  <div>
                    <div
                      className="font-heading"
                      style={{ fontWeight: 600, fontSize: 15, color: "#F5F3FF" }}
                    >
                      Starter Pack
                    </div>
                    <div
                      style={{
                        fontFamily: "Inter,sans-serif",
                        fontSize: 13,
                        color: "#9B8EC4",
                        marginTop: 3,
                      }}
                    >
                      10 Gummies
                    </div>
                  </div>
                  <div
                    style={{
                      background: "rgba(192,132,252,0.1)",
                      border: "1px solid rgba(192,132,252,0.2)",
                      borderRadius: 999,
                      padding: "4px 12px",
                      fontFamily: "Inter,sans-serif",
                      fontWeight: 600,
                      fontSize: 11,
                      color: "#C084FC",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Launch Pack
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    marginTop: 8,
                  }}
                >
                  <Info size={11} color="#5B5280" />
                  <span
                    style={{
                      fontFamily: "Inter,sans-serif",
                      fontSize: 12,
                      color: "#5B5280",
                    }}
                  >
                    More pack sizes available at launch
                  </span>
                </div>
              </div>

              {/* Pricing */}
              <div style={{ marginTop: 28 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                  <span
                    className="font-heading"
                    style={{ fontWeight: 700, fontSize: 40, color: "#F5F3FF" }}
                  >
                    ₹299
                  </span>
                  <span
                    style={{
                      background: "rgba(192,132,252,0.1)",
                      border: "1px solid rgba(192,132,252,0.2)",
                      color: "#C084FC",
                      borderRadius: 999,
                      padding: "4px 12px",
                      fontFamily: "Inter,sans-serif",
                      fontWeight: 600,
                      fontSize: 12,
                    }}
                  >
                    Launch Price
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: "Inter,sans-serif",
                    fontSize: 12,
                    color: "#5B5280",
                    marginTop: 6,
                  }}
                >
                  Indicative launch pricing · Final price confirmed at launch
                </div>
              </div>

              {/* Platform availability + Notify Me */}
              <motion.div
                style={{ marginTop: 32, position: "relative" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div
                  style={{
                    background: "#111236",
                    border: "1px solid rgba(192,132,252,0.1)",
                    borderRadius: 20,
                    padding: 24,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Subtle bg glow */}
                  <div
                    style={{
                      position: "absolute",
                      top: -40,
                      right: -40,
                      width: 150,
                      height: 150,
                      borderRadius: "50%",
                      background: "radial-gradient(circle, rgba(192,132,252,0.08) 0%, transparent 70%)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* Header row */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 20,
                    }}
                  >
                    <span
                      className="font-heading"
                      style={{ fontWeight: 600, fontSize: 16, color: "#F5F3FF" }}
                    >
                      Available soon on
                    </span>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        background: "rgba(192,132,252,0.08)",
                        border: "1px solid rgba(192,132,252,0.15)",
                        borderRadius: 999,
                        padding: "5px 12px",
                      }}
                    >
                      <div
                        className="live-pulse-dot"
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: "#C084FC",
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "Inter,sans-serif",
                          fontWeight: 600,
                          fontSize: 11,
                          color: "#A78BFA",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        Coming Soon
                      </span>
                    </div>
                  </div>

                  {/* Platform grid */}
                  <motion.div
                    className="grid grid-cols-2 md:grid-cols-3"
                    style={{ gap: 12, marginBottom: 20 }}
                    variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {PLATFORMS.map((platform, i) => (
                      <motion.div
                        key={platform.name}
                        variants={{
                          hidden: { opacity: 0, scale: 0.95 },
                          visible: { opacity: 1, scale: 1 },
                        }}
                        transition={{ duration: 0.3 }}
                        style={{
                          background: "#0A0B1E",
                          border: "1px solid rgba(192,132,252,0.06)",
                          borderRadius: 14,
                          padding: "16px 14px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 10,
                          position: "relative",
                          overflow: "hidden",
                          cursor: "default",
                          transition: "all 0.25s ease",
                        }}
                        whileHover={{
                          borderColor: "rgba(192,132,252,0.2)",
                          backgroundColor: "#0F1128",
                          y: -2,
                        }}
                      >
                        {/* Logo area */}
                        <div
                          style={{
                            width: 48,
                            height: 48,
                            borderRadius: 12,
                            background: platform.bg,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            overflow: "hidden",
                          }}
                        >
                          {platformErrors.has(i) ? (
                            <span
                              style={{
                                fontFamily: platform.fallbackFont,
                                fontWeight: 800,
                                fontSize: 22,
                                color: platform.fallbackColor,
                                lineHeight: 1,
                              }}
                            >
                              {platform.fallbackLetter}
                            </span>
                          ) : (
                            <Image
                              src={platform.src}
                              alt={platform.name}
                              width={36}
                              height={36}
                              onError={() => handlePlatformError(i)}
                              style={{ objectFit: "contain", width: 36, height: 36 }}
                            />
                          )}
                        </div>
                        <span
                          className="font-heading"
                          style={{
                            fontWeight: 600,
                            fontSize: 13,
                            color: "#F5F3FF",
                            textAlign: "center",
                          }}
                        >
                          {platform.name}
                        </span>
                        <div
                          style={{
                            background: "rgba(192,132,252,0.06)",
                            border: "1px solid rgba(192,132,252,0.12)",
                            borderRadius: 999,
                            padding: "3px 10px",
                            fontFamily: "Inter,sans-serif",
                            fontWeight: 500,
                            fontSize: 10,
                            color: "#7C6FA0",
                          }}
                        >
                          Coming Soon
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Notify Me row */}
                  <div
                    style={{
                      borderTop: "1px solid rgba(192,132,252,0.08)",
                      paddingTop: 20,
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                    }}
                  >
                    <div>
                      <div
                        className="font-heading"
                        style={{ fontWeight: 600, fontSize: 15, color: "#F5F3FF", marginBottom: 4 }}
                      >
                        Be the first to know when Melly launches
                      </div>
                      <p
                        style={{
                          fontFamily: "Inter,sans-serif",
                          fontSize: 13,
                          color: "#9B8EC4",
                          lineHeight: 1.6,
                          marginBottom: 16,
                        }}
                      >
                        Get notified the moment Melly goes live on your favourite platform - plus an exclusive early-bird discount.
                      </p>
                    </div>
                    {notified ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <CheckCircle2 size={20} color="#5DCAA5" />
                        <div>
                          <div style={{ fontFamily: 'var(--font-heading),sans-serif', fontWeight: 600, fontSize: 15, color: '#F5F3FF' }}>You are on the list!</div>
                          <div style={{ fontFamily: 'Inter,sans-serif', fontSize: 13, color: '#9B8EC4' }}>We will notify you the moment Melly goes live.</div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex flex-col sm:flex-row" style={{ gap: 8 }}>
                          <input
                            ref={notifyRef}
                            type="email"
                            value={notifyEmail}
                            onChange={(e) => setNotifyEmail(e.target.value)}
                            placeholder="your@email.com"
                            style={{
                              flex: 1,
                              background: "rgba(255,255,255,0.04)",
                              border: "1px solid rgba(192,132,252,0.15)",
                              borderRadius: 12,
                              padding: "13px 18px",
                              fontFamily: "Inter,sans-serif",
                              fontSize: 14,
                              color: "#F5F3FF",
                              outline: "none",
                              WebkitBoxShadow: "0 0 0 1000px #111236 inset",
                              WebkitTextFillColor: "#F5F3FF",
                            } as React.CSSProperties}
                            onFocus={(e) => {
                              e.currentTarget.style.borderColor = "rgba(192,132,252,0.4)";
                              e.currentTarget.style.background = "rgba(192,132,252,0.04)";
                            }}
                            onBlur={(e) => {
                              e.currentTarget.style.borderColor = "rgba(192,132,252,0.15)";
                              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                            }}
                          />
                          <button
                            onClick={handleNotify}
                            disabled={isNotifying}
                            style={{
                              background: isNotifying ? "rgba(192,132,252,0.5)" : "#C084FC",
                              color: "#0A0B1E",
                              fontFamily: "var(--font-heading),sans-serif",
                              fontWeight: 700,
                              fontSize: 14,
                              borderRadius: 12,
                              padding: "13px 22px",
                              border: "none",
                              cursor: isNotifying ? "not-allowed" : "pointer",
                              whiteSpace: "nowrap",
                              transition: "all 0.2s ease",
                            }}
                            onMouseEnter={(e) => {
                              if (!isNotifying) {
                                e.currentTarget.style.background = "#E879F9";
                                e.currentTarget.style.transform = "translateY(-1px)";
                                e.currentTarget.style.boxShadow = "0 8px 20px rgba(192,132,252,0.3)";
                              }
                            }}
                            onMouseLeave={(e) => {
                              if (!isNotifying) {
                                e.currentTarget.style.background = "#C084FC";
                                e.currentTarget.style.transform = "translateY(0)";
                                e.currentTarget.style.boxShadow = "none";
                              }
                            }}
                          >
                            {isNotifying ? "Submitting…" : "Notify Me →"}
                          </button>
                        </div>
                        {notifyError && (
                          <p style={{ fontFamily: 'Inter,sans-serif', fontSize: 12, color: 'rgba(255,130,130,0.9)', margin: 0 }}>
                            {notifyError}
                          </p>
                        )}
                      </>
                    )}
                    {!notified && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 5,
                          marginTop: 2,
                        }}
                      >
                        <Lock size={11} color="#3D3A52" />
                        <span
                          style={{
                            fontFamily: "Inter,sans-serif",
                            fontSize: 11,
                            color: "#3D3A52",
                          }}
                        >
                          No spam. Unsubscribe anytime.
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 2 - PRODUCT DETAILS TABS
      ═══════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: "#0F1128", paddingTop: 80, paddingBottom: 80 }}>
        <div className="mx-auto max-w-7xl px-6">
          {/* Tab nav */}
          <div
            className="no-scrollbar"
            style={{
              display: "flex",
              borderBottom: "1px solid rgba(192,132,252,0.1)",
              marginBottom: 48,
              overflowX: "auto",
            }}
          >
            {["Ingredients", "How to Use", "Benefits", "FAQ", "Certificates"].map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                style={{
                  padding: "16px 28px",
                  fontFamily: "var(--font-heading),sans-serif",
                  fontWeight: 600,
                  fontSize: 14,
                  color: activeTab === i ? "#F5F3FF" : "#5B5280",
                  background: "transparent",
                  border: "none",
                  borderBottom: activeTab === i ? "2px solid #C084FC" : "2px solid transparent",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== i) e.currentTarget.style.color = "#9B8EC4";
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== i) e.currentTarget.style.color = "#5B5280";
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab panels */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              {/* ── TAB 0: INGREDIENTS ── */}
              {activeTab === 0 && (
                <div className="flex flex-col lg:flex-row" style={{ gap: 48 }}>
                  <div className="flex-1">
                    <h2
                      className="font-heading"
                      style={{ fontWeight: 600, fontSize: 24, color: "#F5F3FF", marginBottom: 8 }}
                    >
                      What&apos;s inside every Melly
                    </h2>
                    <p
                      style={{
                        fontFamily: "Inter,sans-serif",
                        fontSize: 14,
                        color: "#9B8EC4",
                        marginBottom: 32,
                        lineHeight: 1.6,
                      }}
                    >
                      Every ingredient is chosen for a specific sleep benefit. Nothing unnecessary, nothing harmful.
                    </p>
                    <motion.div
                      variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                      initial="hidden"
                      animate="visible"
                    >
                      {INGREDIENTS.map(({ Icon, name, dosage, benefit, detail }, i) => (
                        <motion.div
                          key={name}
                          variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0 } }}
                          onClick={() =>
                            setExpandedIngredient((prev) => (prev === i ? null : i))
                          }
                          style={{
                            background: "#0A0B1E",
                            border: "1px solid rgba(192,132,252,0.08)",
                            borderRadius: 16,
                            padding: 20,
                            marginBottom: 12,
                            display: "flex",
                            gap: 16,
                            cursor: "pointer",
                          }}
                          whileHover={{
                            borderColor: "rgba(192,132,252,0.2)",
                            backgroundColor: "#111236",
                          }}
                          transition={{ duration: 0.2 }}
                        >
                          <div
                            style={{
                              width: 44,
                              height: 44,
                              flexShrink: 0,
                              background: "rgba(192,132,252,0.1)",
                              borderRadius: 12,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Icon size={20} color="#C084FC" />
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "flex-start",
                                gap: 8,
                              }}
                            >
                              <span
                                className="font-heading"
                                style={{ fontWeight: 600, fontSize: 16, color: "#F5F3FF" }}
                              >
                                {name}
                              </span>
                              <span
                                style={{
                                  fontFamily: "Inter,sans-serif",
                                  fontWeight: 500,
                                  fontSize: 13,
                                  color: "#A78BFA",
                                  whiteSpace: "nowrap",
                                  flexShrink: 0,
                                }}
                              >
                                {dosage}
                              </span>
                            </div>
                            <p
                              style={{
                                fontFamily: "Inter,sans-serif",
                                fontSize: 13,
                                color: "#9B8EC4",
                                marginTop: 4,
                                lineHeight: 1.6,
                              }}
                            >
                              {benefit}
                            </p>
                            <AnimatePresence>
                              {expandedIngredient === i && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3 }}
                                  style={{ overflow: "hidden" }}
                                >
                                  <p
                                    style={{
                                      fontFamily: "Inter,sans-serif",
                                      fontSize: 12,
                                      color: "#5B5280",
                                      marginTop: 8,
                                      lineHeight: 1.7,
                                      paddingBottom: 4,
                                    }}
                                  >
                                    {detail}
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>

                  <div className="w-full lg:max-w-[400px] lg:flex-shrink-0">
                    <h3
                      className="font-heading"
                      style={{ fontWeight: 600, fontSize: 18, color: "#F5F3FF", marginBottom: 16 }}
                    >
                      Supplement Facts
                    </h3>
                    <div
                      style={{
                        background: "#12133a",
                        border: "1px solid rgba(192,132,252,0.32)",
                        borderRadius: 16,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          background: "rgba(192,132,252,0.14)",
                          padding: "12px 20px",
                          display: "grid",
                          gridTemplateColumns: "2fr 1fr 1fr",
                          gap: 8,
                          borderBottom: "1px solid rgba(192,132,252,0.28)",
                        }}
                      >
                        {["Ingredient", "Per Gummy", "% DV"].map((col) => (
                          <span
                            key={col}
                            style={{
                              fontFamily: "Inter,sans-serif",
                              fontWeight: 700,
                              fontSize: 11,
                              color: "#F5F3FF",
                              textTransform: "uppercase",
                              letterSpacing: "0.08em",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {col}
                          </span>
                        ))}
                      </div>
                      {SUPPLEMENT_ROWS.map((row, i) => (
                        <div
                          key={i}
                          style={{
                            padding: "13px 20px",
                            display: "grid",
                            gridTemplateColumns: "2fr 1fr 1fr",
                            gap: 8,
                            borderBottom:
                              i < SUPPLEMENT_ROWS.length - 1
                                ? "1px solid rgba(192,132,252,0.16)"
                                : "none",
                            background: i % 2 === 0 ? "transparent" : "rgba(192,132,252,0.06)",
                          }}
                        >
                          {[row.ingredient, row.perGummy, row.dv].map((val, j) => (
                            <span
                              key={j}
                              style={{
                                fontFamily: "Inter,sans-serif",
                                fontSize: 13,
                                fontWeight: j === 0 ? 500 : 400,
                                color: j === 0 ? "#F5F3FF" : "#A78BFA",
                              }}
                            >
                              {val}
                            </span>
                          ))}
                        </div>
                      ))}
                      <div
                        style={{
                          padding: "12px 20px",
                          fontFamily: "Inter,sans-serif",
                          fontSize: 11,
                          color: "#9B8EC4",
                          lineHeight: 1.6,
                          borderTop: "1px solid rgba(192,132,252,0.16)",
                        }}
                      >
                        * Daily value not established. †These statements have not been evaluated by FSSAI as disease treatment claims.
                      </div>
                    </div>

                    <div
                      style={{
                        marginTop: 16,
                        background: "#12133a",
                        border: "1px solid rgba(192,132,252,0.2)",
                        borderRadius: 12,
                        padding: "16px 20px",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "Inter,sans-serif",
                          fontWeight: 600,
                          fontSize: 13,
                          color: "#C084FC",
                          marginBottom: 8,
                        }}
                      >
                        Other ingredients:
                      </div>
                      <p
                        style={{
                          fontFamily: "Inter,sans-serif",
                          fontSize: 12,
                          color: "#9B8EC4",
                          lineHeight: 1.7,
                        }}
                      >
                        Glucose syrup, Sugar, Pectin, Citric acid, Natural flavoring (Mixed Berry), Natural coloring (Grape skin extract). Contains no artificial colors, artificial flavors, preservatives, gelatin, or gluten.
                      </p>
                      <div style={{ marginTop: 10 }}>
                        <span
                          style={{
                            fontFamily: "Inter,sans-serif",
                            fontWeight: 500,
                            fontSize: 12,
                            color: "#F5F3FF",
                          }}
                        >
                          Allergen info:{" "}
                        </span>
                        <span
                          style={{
                            fontFamily: "Inter,sans-serif",
                            fontSize: 12,
                            color: "#9B8EC4",
                          }}
                        >
                          Manufactured in a facility that may process tree nuts and soy.
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── TAB 1: HOW TO USE ── */}
              {activeTab === 1 && (
                <div className="mx-auto" style={{ maxWidth: 720 }}>
                  <h2
                    className="font-heading"
                    style={{ fontWeight: 600, fontSize: 28, color: "#F5F3FF", marginBottom: 8 }}
                  >
                    Your nightly Melly ritual
                  </h2>
                  <p
                    style={{
                      fontFamily: "Inter,sans-serif",
                      fontSize: 15,
                      color: "#9B8EC4",
                      marginBottom: 40,
                      lineHeight: 1.6,
                    }}
                  >
                    Simple enough to do every night, effective enough to actually change how you sleep.
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                    {HOW_TO_USE_STEPS.map((step, i) => (
                      <div key={i} style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                        <div
                          style={{
                            width: 40,
                            height: 40,
                            flexShrink: 0,
                            borderRadius: "50%",
                            background: "rgba(192,132,252,0.1)",
                            border: "1px solid rgba(192,132,252,0.2)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: "var(--font-heading),sans-serif",
                            fontWeight: 700,
                            fontSize: 15,
                            color: "#C084FC",
                          }}
                        >
                          {i + 1}
                        </div>
                        <div>
                          <div
                            className="font-heading"
                            style={{ fontWeight: 600, fontSize: 17, color: "#F5F3FF", marginBottom: 6 }}
                          >
                            {step.title}
                          </div>
                          <p
                            style={{
                              fontFamily: "Inter,sans-serif",
                              fontSize: 14,
                              color: "#9B8EC4",
                              lineHeight: 1.75,
                            }}
                          >
                            {step.body}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      marginTop: 40,
                      background: "rgba(192,132,252,0.04)",
                      border: "1px solid rgba(192,132,252,0.1)",
                      borderRadius: 16,
                      padding: 24,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 16,
                      }}
                    >
                      <AlertCircle size={16} color="#A78BFA" />
                      <span
                        className="font-heading"
                        style={{ fontWeight: 600, fontSize: 15, color: "#F5F3FF" }}
                      >
                        Important
                      </span>
                    </div>
                    {HOW_TO_USE_NOTES.map((note, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          gap: 8,
                          marginBottom: i < HOW_TO_USE_NOTES.length - 1 ? 10 : 0,
                          alignItems: "flex-start",
                        }}
                      >
                        <Info size={14} color="#A78BFA" style={{ flexShrink: 0, marginTop: 2 }} />
                        <span
                          style={{
                            fontFamily: "Inter,sans-serif",
                            fontSize: 13,
                            color: "#9B8EC4",
                            lineHeight: 1.6,
                          }}
                        >
                          {note}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── TAB 2: BENEFITS ── */}
              {activeTab === 2 && (
                <div>
                  <h2
                    className="font-heading"
                    style={{ fontWeight: 600, fontSize: 28, color: "#F5F3FF", marginBottom: 8 }}
                  >
                    What Melly does for you
                  </h2>
                  <p
                    style={{
                      fontFamily: "Inter,sans-serif",
                      fontSize: 15,
                      color: "#9B8EC4",
                      marginBottom: 32,
                      lineHeight: 1.6,
                    }}
                  >
                    Every benefit is a direct result of the specific ingredients and their clinically studied dosages.
                  </p>
                  <motion.div
                    className="grid grid-cols-1 md:grid-cols-2"
                    style={{ gap: 20 }}
                    variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                    initial="hidden"
                    animate="visible"
                  >
                    {BENEFITS.map(({ Icon, title, body, time }) => (
                      <motion.div
                        key={title}
                        variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
                        style={{
                          background: "#0A0B1E",
                          border: "1px solid rgba(192,132,252,0.08)",
                          borderRadius: 20,
                          padding: 28,
                        }}
                        whileHover={{ borderColor: "rgba(192,132,252,0.25)", y: -4 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div
                          style={{
                            width: 44,
                            height: 44,
                            background: "rgba(192,132,252,0.1)",
                            borderRadius: 12,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginBottom: 16,
                          }}
                        >
                          <Icon size={20} color="#C084FC" />
                        </div>
                        <div
                          className="font-heading"
                          style={{ fontWeight: 600, fontSize: 17, color: "#F5F3FF", marginBottom: 8 }}
                        >
                          {title}
                        </div>
                        <p
                          style={{
                            fontFamily: "Inter,sans-serif",
                            fontSize: 13,
                            color: "#9B8EC4",
                            lineHeight: 1.7,
                          }}
                        >
                          {body}
                        </p>
                        <div
                          style={{
                            marginTop: 16,
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                            fontFamily: "Inter,sans-serif",
                            fontWeight: 500,
                            fontSize: 11,
                            color: "#A78BFA",
                          }}
                        >
                          <Clock size={11} color="#A78BFA" />
                          {time}
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              )}

              {/* ── TAB 3: FAQ ── */}
              {activeTab === 3 && (
                <div className="mx-auto" style={{ maxWidth: 720 }}>
                  <h2
                    className="font-heading"
                    style={{ fontWeight: 600, fontSize: 28, color: "#F5F3FF", marginBottom: 40 }}
                  >
                    Frequently asked questions
                  </h2>
                  {FAQS.map((faq, i) => {
                    const isOpen = openFaqs.has(i);
                    return (
                      <div
                        key={i}
                        style={{
                          borderBottom: "1px solid rgba(192,132,252,0.06)",
                          padding: "20px 0",
                        }}
                      >
                        <button
                          onClick={() => toggleFaq(i)}
                          style={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            background: "transparent",
                            border: "none",
                            cursor: "pointer",
                            padding: 0,
                            textAlign: "left",
                            gap: 16,
                          }}
                        >
                          <span
                            className="font-heading"
                            style={{
                              fontWeight: 600,
                              fontSize: 16,
                              color: isOpen ? "#C084FC" : "#F5F3FF",
                              transition: "color 0.2s",
                              flex: 1,
                            }}
                          >
                            {faq.q}
                          </span>
                          <ChevronDown
                            size={18}
                            color={isOpen ? "#C084FC" : "#5B5280"}
                            style={{
                              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                              transition: "transform 0.3s ease",
                              flexShrink: 0,
                            }}
                          />
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeOut" }}
                              style={{ overflow: "hidden" }}
                            >
                              <p
                                style={{
                                  fontFamily: "Inter,sans-serif",
                                  fontSize: 14,
                                  color: "#9B8EC4",
                                  lineHeight: 1.8,
                                  paddingTop: 12,
                                  paddingBottom: 4,
                                }}
                              >
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* ── TAB 4: CERTIFICATES ── */}
              {activeTab === 4 && (
                <div className="mx-auto" style={{ maxWidth: 720 }}>
                  <h2
                    className="font-heading"
                    style={{ fontWeight: 600, fontSize: 28, color: "#F5F3FF", marginBottom: 8 }}
                  >
                    Quality and compliance
                  </h2>
                  <p
                    style={{
                      fontFamily: "Inter,sans-serif",
                      fontSize: 15,
                      color: "#9B8EC4",
                      marginBottom: 40,
                      lineHeight: 1.6,
                    }}
                  >
                    MelloLeaf Wellness is committed to the highest standards of quality, safety, and transparency.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 20 }}>
                    {CERTIFICATES.map(({ Icon, name, description, status }) => (
                      <div
                        key={name}
                        style={{
                          background: "#0A0B1E",
                          border: "1px solid rgba(192,132,252,0.08)",
                          borderRadius: 20,
                          padding: 32,
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            width: 80,
                            height: 80,
                            borderRadius: "50%",
                            background: "rgba(192,132,252,0.08)",
                            border: "1px solid rgba(192,132,252,0.15)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            margin: "0 auto 20px",
                          }}
                        >
                          <Icon size={32} color="#C084FC" />
                        </div>
                        <div
                          className="font-heading"
                          style={{ fontWeight: 600, fontSize: 16, color: "#F5F3FF", marginBottom: 8 }}
                        >
                          {name}
                        </div>
                        <p
                          style={{
                            fontFamily: "Inter,sans-serif",
                            fontSize: 13,
                            color: "#9B8EC4",
                            lineHeight: 1.65,
                          }}
                        >
                          {description}
                        </p>
                        <div
                          style={{
                            marginTop: 16,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            background: "rgba(192,132,252,0.06)",
                            border: "1px solid rgba(192,132,252,0.12)",
                            borderRadius: 999,
                            padding: "4px 12px",
                            fontFamily: "Inter,sans-serif",
                            fontWeight: 500,
                            fontSize: 11,
                            color: "#A78BFA",
                          }}
                        >
                          <Check size={10} color="#A78BFA" />
                          {status}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 3 - WHY MELLY OVER OTHERS
      ═══════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: "#0A0B1E", paddingTop: 80, paddingBottom: 80 }}>
        <div className="mx-auto max-w-7xl px-6">
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2
              className="font-heading"
              style={{
                fontWeight: 600,
                fontSize: "clamp(28px, 4vw, 36px)",
                color: "#F5F3FF",
                marginBottom: 8,
              }}
            >
              Why Melly over everything else
            </h2>
            <p
              style={{
                fontFamily: "Inter,sans-serif",
                fontSize: 16,
                color: "#9B8EC4",
                maxWidth: 520,
                margin: "0 auto",
                lineHeight: 1.6,
              }}
            >
              We built Melly because everything else either did not work, made us dependent, or left us feeling worse in the morning.
            </p>
          </div>

          <div style={{ overflowX: "auto" }}>
            <div
              style={{
                background: "#111236",
                border: "1px solid rgba(192,132,252,0.1)",
                borderRadius: 24,
                overflow: "hidden",
                minWidth: 520,
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1fr 1fr",
                  background: "rgba(192,132,252,0.06)",
                  padding: "20px 24px",
                  borderBottom: "1px solid rgba(192,132,252,0.1)",
                }}
              >
                <div />
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                  <span style={{ color: "#C084FC", fontSize: 14 }}>★</span>
                  <span className="font-heading" style={{ fontWeight: 700, fontSize: 15, color: "#C084FC" }}>
                    Melly
                  </span>
                </div>
                {["Prescription Aids", "Other Supplements"].map((col) => (
                  <div key={col} style={{ textAlign: "center" }}>
                    <span className="font-heading" style={{ fontWeight: 600, fontSize: 13, color: "#9B8EC4" }}>
                      {col}
                    </span>
                  </div>
                ))}
              </div>

              <motion.div
                variants={{ visible: { transition: { staggerChildren: 0.04 } } }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {COMPARISON_ROWS.map((row, i) => (
                  <motion.div
                    key={row.feature}
                    variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "2fr 1fr 1fr 1fr",
                      padding: "18px 24px",
                      borderBottom:
                        i < COMPARISON_ROWS.length - 1
                          ? "1px solid rgba(192,132,252,0.05)"
                          : "none",
                      alignItems: "center",
                    }}
                    whileHover={{ backgroundColor: "rgba(192,132,252,0.02)" }}
                  >
                    <span style={{ fontFamily: "Inter,sans-serif", fontWeight: 500, fontSize: 14, color: "#9B8EC4" }}>
                      {row.feature}
                    </span>
                    <CompCell value={row.melly} isMelly />
                    <CompCell value={row.prescription} />
                    <CompCell value={row.other} />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SECTION 4 - FINAL CTA
      ═══════════════════════════════════════════════════ */}
      <section
        style={{
          backgroundColor: "#08091A",
          paddingTop: 100,
          paddingBottom: 100,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 700,
            height: 500,
            background: "radial-gradient(ellipse at center, rgba(192,132,252,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <motion.div
          className="mx-auto px-6 text-center"
          style={{ maxWidth: 800, position: "relative" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span
            style={{
              fontFamily: "Inter,sans-serif",
              fontSize: 11,
              color: "#A78BFA",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              display: "block",
              marginBottom: 20,
            }}
          >
            ✦ Ready to sleep better?
          </span>
          <h2
            className="font-heading"
            style={{
              fontWeight: 700,
              fontSize: "clamp(36px, 5.5vw, 56px)",
              color: "#F5F3FF",
              lineHeight: 1.15,
              marginBottom: 20,
            }}
          >
            Your first great night{" "}
            <span style={{ color: "#C084FC" }}>starts tonight.</span>
          </h2>
          <p
            style={{
              fontFamily: "Inter,sans-serif",
              fontSize: 17,
              color: "#9B8EC4",
              marginBottom: 40,
              lineHeight: 1.65,
            }}
          >
            Join thousands of people who are already sleeping better with Melly.
          </p>

          <div
            style={{
              display: "flex",
              gap: 16,
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: 28,
            }}
          >
            <button
              onClick={scrollToNotify}
              style={{
                background: "#C084FC",
                color: "#0A0B1E",
                fontFamily: "var(--font-heading),sans-serif",
                fontWeight: 700,
                fontSize: 16,
                borderRadius: 999,
                padding: "16px 40px",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 0 32px rgba(192,132,252,0.3)",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#E879F9";
                e.currentTarget.style.boxShadow = "0 0 48px rgba(232,121,249,0.4)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#C084FC";
                e.currentTarget.style.boxShadow = "0 0 32px rgba(192,132,252,0.3)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Notify Me at Launch →
            </button>
            <Link
              href="/sleep-quiz"
              style={{
                background: "transparent",
                border: "1px solid rgba(192,132,252,0.3)",
                color: "#A78BFA",
                fontFamily: "var(--font-heading),sans-serif",
                fontWeight: 600,
                fontSize: 16,
                borderRadius: 16,
                padding: "16px 36px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                transition: "all 0.25s ease",
              }}
            >
              Take the Sleep Quiz →
            </Link>
          </div>

          {/* Updated trust row */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 20,
              flexWrap: "wrap",
              marginTop: 12,
            }}
          >
            {[
              { Icon: Leaf, text: "100% natural ingredients" },
              { Icon: ShieldCheck, text: "FSSAI licensed facility" },
              { Icon: Globe, text: "Launching across India" },
            ].map(({ Icon, text }) => (
              <div key={text} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <Icon size={12} color="#A78BFA" />
                <span style={{ fontFamily: "Inter,sans-serif", fontSize: 12, color: "#5B5280" }}>
                  {text}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </>
  );
}
