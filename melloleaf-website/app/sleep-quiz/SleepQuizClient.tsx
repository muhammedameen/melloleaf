"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Moon,
  Clock,
  Sun,
  Brain,
  Sparkles,
  Check,
  ChevronLeft,
  RotateCcw,
  ArrowRight,
  Lock,
  Star,
  Smartphone,
  BookOpen,
  Shield,
  Heart,
  Users,
  CloudRain,
  CloudSun,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

type Category = "poor" | "fair" | "good" | "great";

interface Option {
  text: string;
  subtext: string;
  score: number;
}

interface Question {
  id: number;
  icon: string;
  question: string;
  context: string;
  options: Option[];
}

interface Recommendation {
  icon: string;
  title: string;
  body: string;
  cta?: { text: string; href: string };
}

interface CategoryConfig {
  label: string;
  color: string;
  borderColor: string;
  bgColor: string;
  glowColor: string;
  icon: string;
  headline: string;
  summary: string;
  recommendations: Recommendation[];
}

// ─── Data ────────────────────────────────────────────────────────────────────

const questions: Question[] = [
  {
    id: 1,
    icon: "Clock",
    question: "How long does it usually take you to fall asleep?",
    context: "Think about a typical night - not your best or worst.",
    options: [
      { text: "Under 10 minutes", subtext: "I'm out almost immediately", score: 4 },
      { text: "10 to 20 minutes", subtext: "Takes a little while", score: 3 },
      { text: "20 to 45 minutes", subtext: "I lie awake for a while", score: 2 },
      { text: "Over 45 minutes", subtext: "Takes a really long time", score: 1 },
    ],
  },
  {
    id: 2,
    icon: "Moon",
    question: "How many times do you typically wake up during the night?",
    context: "Include any brief awakenings - even if you fall back asleep quickly.",
    options: [
      { text: "I rarely wake up", subtext: "Sleep straight through most nights", score: 4 },
      { text: "Once, briefly", subtext: "Fall back asleep easily", score: 3 },
      { text: "2 to 3 times", subtext: "Takes effort to fall back asleep", score: 2 },
      { text: "More than 3 times", subtext: "My sleep is quite fragmented", score: 1 },
    ],
  },
  {
    id: 3,
    icon: "Sun",
    question: "How do you feel within the first hour of waking up?",
    context: "Be honest - this is one of the best indicators of sleep quality.",
    options: [
      { text: "Clear and energised", subtext: "Ready to start the day", score: 4 },
      { text: "Okay after some coffee", subtext: "Need a little help to get going", score: 3 },
      { text: "Groggy and slow", subtext: "Takes an hour to feel normal", score: 2 },
      { text: "Exhausted from the start", subtext: "Feel like I barely slept", score: 1 },
    ],
  },
  {
    id: 4,
    icon: "Brain",
    question: "How often do you feel tired or low on energy during the day?",
    context: "Think about your energy levels on a typical weekday afternoon.",
    options: [
      { text: "Rarely or never", subtext: "My energy is consistent", score: 4 },
      { text: "Once or twice a week", subtext: "Occasional afternoon dips", score: 3 },
      { text: "Most days", subtext: "Tired is my default state", score: 2 },
      { text: "Every single day", subtext: "I'm always running on empty", score: 1 },
    ],
  },
  {
    id: 5,
    icon: "Sparkles",
    question: "How satisfied are you with your sleep overall?",
    context: "Your gut feeling matters as much as the numbers.",
    options: [
      { text: "Very satisfied", subtext: "Sleep is one of my strengths", score: 4 },
      { text: "Somewhat satisfied", subtext: "Room for improvement", score: 3 },
      { text: "Not very satisfied", subtext: "I know my sleep isn't great", score: 2 },
      { text: "Very unsatisfied", subtext: "Sleep is a real problem for me", score: 1 },
    ],
  },
];

const shortLabels = [
  "Time to fall asleep",
  "Night wakings",
  "Morning feeling",
  "Daytime energy",
  "Overall satisfaction",
];

const categoryConfigs: Record<Category, CategoryConfig> = {
  poor: {
    label: "Needs Attention",
    color: "rgba(255,100,100,0.9)",
    borderColor: "rgba(255,100,100,0.2)",
    bgColor: "rgba(255,100,100,0.06)",
    glowColor: "rgba(255,100,100,0.08)",
    icon: "CloudRain",
    headline: "Your sleep needs some love",
    summary:
      "Your score suggests you are experiencing significant sleep difficulties that are likely affecting your daily life, mood, and performance. The good news - this is very fixable.",
    recommendations: [
      {
        icon: "Moon",
        title: "Start with Melly tonight",
        body: "With a score in this range, your sleep needs immediate support. Melly's melatonin and ashwagandha combination is specifically designed to help people struggling with prolonged sleep onset and frequent night wakings.",
        cta: { text: "Notify me at launch →", href: "/product" },
      },
      {
        icon: "Smartphone",
        title: "Cut screens 1 hour before bed",
        body: "Blue light from screens suppresses melatonin production by up to 50%. This single change can reduce sleep onset time by 20-30 minutes within a week.",
      },
      {
        icon: "BookOpen",
        title: "Read: Sleep Hygiene Guide",
        body: "Our comprehensive guide covers the 10 evidence-based habits that have the biggest impact on sleep quality.",
        cta: { text: "Read the guide →", href: "/blog/sleep-hygiene" },
      },
    ],
  },
  fair: {
    label: "Room To Improve",
    color: "rgba(245,166,35,0.95)",
    borderColor: "rgba(245,166,35,0.2)",
    bgColor: "rgba(245,166,35,0.06)",
    glowColor: "rgba(245,166,35,0.08)",
    icon: "CloudSun",
    headline: "You're getting some sleep but missing the deep rest",
    summary:
      "You are managing but not thriving. Your sleep is inconsistent and you are likely missing the deep restorative stages your body and mind need to fully recover.",
    recommendations: [
      {
        icon: "Moon",
        title: "Melly could fill the gap",
        body: "You are getting sleep but not the deep restorative kind. Ashwagandha in Melly specifically targets cortisol reduction which is the most common reason people miss deep sleep stages.",
        cta: { text: "Learn about Melly →", href: "/product" },
      },
      {
        icon: "Clock",
        title: "Fix your sleep schedule first",
        body: "Going to bed and waking at the same time every day - even weekends - is the single most impactful sleep habit you can build. Your circadian rhythm rewards consistency.",
      },
      {
        icon: "BookOpen",
        title: "Read: Understanding Sleep Cycles",
        body: "Understanding what happens in each stage of sleep will change how you think about rest.",
        cta: { text: "Read the article →", href: "/blog/sleep-cycles" },
      },
    ],
  },
  good: {
    label: "Good Sleeper",
    color: "#5DCAA5",
    borderColor: "rgba(93,202,165,0.2)",
    bgColor: "rgba(93,202,165,0.06)",
    glowColor: "rgba(93,202,165,0.08)",
    icon: "CloudSun",
    headline: "You sleep well - let's keep it that way",
    summary:
      "You have solid sleep habits and your body is getting meaningful rest most nights. A few small refinements could push you from good to exceptional.",
    recommendations: [
      {
        icon: "Shield",
        title: "Protect what you have built",
        body: "Good sleep can be disrupted by stress, travel, and life changes. Some people use Melly occasionally - not nightly - to maintain their sleep quality during demanding periods.",
        cta: { text: "Learn about Melly →", href: "/product" },
      },
      {
        icon: "Sparkles",
        title: "Optimise for deep sleep",
        body: "At this level consider optimising your sleep environment - temperature between 18-20°C, complete darkness, and white noise if you are in a noisy area.",
      },
      {
        icon: "BookOpen",
        title: "Read: Optimising Sleep Quality",
        body: "Advanced strategies for people who already sleep well but want to sleep exceptionally.",
        cta: { text: "Read the article →", href: "/blog/optimise-sleep" },
      },
    ],
  },
  great: {
    label: "Great Sleeper",
    color: "#C084FC",
    borderColor: "rgba(192,132,252,0.25)",
    bgColor: "rgba(192,132,252,0.08)",
    glowColor: "rgba(192,132,252,0.1)",
    icon: "Sparkles",
    headline: "You are already your best slept self",
    summary:
      "Genuinely impressive. You have either naturally good sleep or have worked hard to build great habits. Protect what you have built - and keep reading our blog to stay informed.",
    recommendations: [
      {
        icon: "Heart",
        title: "You genuinely don't need Melly",
        body: "We would rather be honest than make a sale. Your sleep is excellent. Focus on maintaining your routine and protecting your sleep schedule during stressful periods.",
      },
      {
        icon: "BookOpen",
        title: "Share what works for you",
        body: "Great sleepers are rare. Consider sharing your habits with people around you - especially parents, partners, or colleagues who struggle.",
      },
      {
        icon: "Users",
        title: "Follow us for sleep science",
        body: "Stay up to date with the latest sleep research and wellness insights from our blog and social channels.",
        cta: { text: "Browse the blog →", href: "/blog" },
      },
    ],
  },
};

// ─── Icon helper ──────────────────────────────────────────────────────────────

function IconByName({
  name,
  size,
  color,
}: {
  name: string;
  size: number;
  color: string;
}) {
  const props = { size, color, strokeWidth: 1.8 };
  const map: Record<string, React.ReactElement> = {
    Moon: <Moon {...props} />,
    Clock: <Clock {...props} />,
    Sun: <Sun {...props} />,
    Brain: <Brain {...props} />,
    Sparkles: <Sparkles {...props} />,
    Smartphone: <Smartphone {...props} />,
    BookOpen: <BookOpen {...props} />,
    Shield: <Shield {...props} />,
    Heart: <Heart {...props} />,
    Users: <Users {...props} />,
    CloudRain: <CloudRain {...props} />,
    CloudSun: <CloudSun {...props} />,
  };
  return map[name] ?? null;
}

// ─── Star dots ────────────────────────────────────────────────────────────────

const STARS = [
  { top: "8%", left: "12%", size: 2, opacity: 0.4 },
  { top: "15%", left: "85%", size: 1.5, opacity: 0.3 },
  { top: "30%", left: "5%", size: 2.5, opacity: 0.5 },
  { top: "45%", left: "92%", size: 1.5, opacity: 0.25 },
  { top: "60%", left: "8%", size: 2, opacity: 0.35 },
  { top: "70%", left: "88%", size: 2, opacity: 0.4 },
  { top: "85%", left: "15%", size: 1.5, opacity: 0.3 },
  { top: "90%", left: "80%", size: 2, opacity: 0.3 },
];

// ─── Main component ───────────────────────────────────────────────────────────

export default function SleepQuizClient() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const directionRef = useRef(1);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [displayScore, setDisplayScore] = useState(0);
  const [ringAnimated, setRingAnimated] = useState(false);

  const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0);
  const percentage =
    Object.keys(answers).length > 0 ? Math.round((totalScore / 20) * 100) : 0;

  const getCategory = (pct: number): Category => {
    if (pct <= 39) return "poor";
    if (pct <= 69) return "fair";
    if (pct <= 84) return "good";
    return "great";
  };

  const category = getCategory(percentage);
  const config = categoryConfigs[category];
  const circumference = 2 * Math.PI * 70; // ≈ 439.82

  // Count-up + ring animation when results screen mounts
  useEffect(() => {
    if (currentStep !== 6) return;
    setDisplayScore(0);
    setRingAnimated(false);

    const ringTimer = setTimeout(() => setRingAnimated(true), 300);

    let intervalId: ReturnType<typeof setInterval> | undefined;
    let start = 0;
    const step = percentage > 0 ? percentage / (1500 / 16) : 0;

    const countTimer = setTimeout(() => {
      if (percentage === 0) {
        setDisplayScore(0);
        return;
      }
      intervalId = setInterval(() => {
        start += step;
        if (start >= percentage) {
          setDisplayScore(percentage);
          clearInterval(intervalId);
        } else {
          setDisplayScore(Math.round(start));
        }
      }, 16);
    }, 300);

    return () => {
      clearTimeout(ringTimer);
      clearTimeout(countTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [currentStep, percentage]);

  // Reset selected option highlight when step changes
  useEffect(() => {
    setSelectedOption(null);
  }, [currentStep]);

  const handleAnswer = (questionIndex: number, score: number, optionIdx: number) => {
    setSelectedOption(optionIdx);
    setTimeout(() => {
      setAnswers((prev) => ({ ...prev, [questionIndex]: score }));
      directionRef.current = 1;
      setCurrentStep((prev) => (prev === 5 ? 6 : prev + 1));
    }, 600);
  };

  const goBack = () => {
    directionRef.current = -1;
    setCurrentStep((prev) => prev - 1);
  };

  const skip = () => {
    const qi = currentStep;
    setAnswers((prev) => ({ ...prev, [qi]: 2 }));
    directionRef.current = 1;
    setCurrentStep((prev) => (prev === 5 ? 6 : prev + 1));
  };

  const retake = () => {
    setCurrentStep(0);
    setAnswers({});
    setEmail("");
    setEmailSubmitted(false);
    setDisplayScore(0);
    setRingAnimated(false);
    directionRef.current = 1;
    setSelectedOption(null);
  };

  const currentQuestion =
    currentStep >= 1 && currentStep <= 5 ? questions[currentStep - 1] : null;

  return (
    <>
      <style>{`
        @keyframes quizMoonPulse {
          0%, 100% { box-shadow: 0 0 20px rgba(192,132,252,0.2); }
          50% { box-shadow: 0 0 40px rgba(192,132,252,0.4); }
        }
        .quiz-option {
          transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
        }
        .quiz-option:not(.selected):hover {
          border-color: rgba(192,132,252,0.3) !important;
          background: #0F1128 !important;
          transform: translateX(4px);
        }
        .quiz-option.selected {
          border-color: #C084FC !important;
          background: rgba(192,132,252,0.08) !important;
          box-shadow: 0 0 0 1px rgba(192,132,252,0.2);
        }
        .quiz-start-btn {
          transition: background 0.25s ease, box-shadow 0.25s ease;
        }
        .quiz-start-btn:hover {
          background: #E879F9 !important;
          box-shadow: 0 0 60px rgba(232,121,249,0.45) !important;
        }
        .quiz-back-btn { transition: color 0.2s ease; }
        .quiz-back-btn:hover { color: #9B8EC4 !important; }
        .quiz-skip-btn { transition: color 0.2s ease; }
        .quiz-skip-btn:hover { color: #5B5280 !important; }
        .quiz-retake {
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .quiz-retake:hover {
          border-color: rgba(192,132,252,0.7) !important;
          background: rgba(192,132,252,0.1) !important;
        }
        .quiz-product-btn { transition: background 0.2s ease; }
        .quiz-product-btn:hover { background: #E879F9 !important; }
        .quiz-blog-btn {
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .quiz-blog-btn:hover {
          border-color: rgba(192,132,252,0.7) !important;
          background: rgba(192,132,252,0.1) !important;
        }
        .rec-card { transition: border-color 0.25s ease, background 0.25s ease; }
        .rec-card:hover {
          border-color: rgba(192,132,252,0.2) !important;
          background: #161840 !important;
        }
        .rec-cta-link { transition: color 0.2s ease; }
        .rec-cta-link:hover { color: #E879F9 !important; }
        .quiz-email-input:focus {
          border-color: rgba(192,132,252,0.4) !important;
          outline: none;
        }
      `}</style>

      {/* Page wrapper */}
      <div
        style={{
          backgroundColor: "#0A0B1E",
          minHeight: "100vh",
          paddingTop: 100,
          paddingBottom: 80,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background radial glow */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 800,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(192,132,252,0.07) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Star dots */}
        {STARS.map((star, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              borderRadius: "50%",
              backgroundColor: "#fff",
              opacity: star.opacity,
              pointerEvents: "none",
            }}
          />
        ))}

        {/* Content wrapper */}
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            padding: "0 24px",
            position: "relative",
            zIndex: 1,
          }}
        >
          <AnimatePresence mode="wait">
            {/* ── STEP 0: INTRO ── */}
            {currentStep === 0 && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Moon icon with pulse */}
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: "rgba(192,132,252,0.1)",
                    border: "1px solid rgba(192,132,252,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 28px",
                    animation: "quizMoonPulse 3s ease-in-out infinite",
                  }}
                >
                  <Moon size={36} color="#C084FC" />
                </div>

                {/* Eyebrow */}
                <p
                  className="font-sans"
                  style={{
                    color: "#A78BFA",
                    fontSize: 11,
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    marginBottom: 16,
                    textAlign: "center",
                  }}
                >
                  ✦ Free Sleep Assessment
                </p>

                {/* Headline */}
                <h1
                  className="font-heading"
                  style={{
                    fontWeight: 700,
                    fontSize: "clamp(36px, 5vw, 48px)",
                    color: "#F5F3FF",
                    lineHeight: 1.15,
                    textAlign: "center",
                    margin: 0,
                  }}
                >
                  How well are you{" "}
                  <span style={{ color: "#C084FC" }}>really sleeping?</span>
                </h1>

                {/* Subtext */}
                <p
                  className="font-sans"
                  style={{
                    fontSize: 16,
                    color: "#9B8EC4",
                    lineHeight: 1.75,
                    maxWidth: 480,
                    margin: "20px auto 40px",
                    textAlign: "center",
                  }}
                >
                  Answer 5 honest questions about your sleep habits and we will give you a
                  personalised sleep score - plus specific, science-backed tips to help you
                  sleep better starting tonight.
                </p>

                {/* Before / After visual */}
                <div
                  style={{
                    position: "relative",
                    borderRadius: 20,
                    overflow: "hidden",
                    height: 200,
                    maxWidth: 480,
                    margin: "0 auto 36px",
                  }}
                >
                  <Image
                    src="/images/Woman_before_and_after.jpeg"
                    alt="Transform your sleep quality"
                    fill
                    sizes="480px"
                    style={{ objectFit: "cover", objectPosition: "center 20%", filter: "brightness(0.68) saturate(0.85)" }}
                  />
                  <div
                    aria-hidden
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to bottom, rgba(10,11,30,0.1) 0%, rgba(10,11,30,0.65) 100%)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 16,
                      left: 20,
                      fontFamily: "Inter,sans-serif",
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#C084FC",
                    }}
                  >
                    Find out where you stand - and what to do about it.
                  </div>
                </div>

                {/* Feature pills */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: 10,
                    flexWrap: "wrap",
                    marginBottom: 40,
                  }}
                >
                  {[
                    { Icon: Clock, label: "2 minutes" },
                    { Icon: Lock, label: "100% private" },
                    { Icon: Star, label: "Personalised results" },
                  ].map(({ Icon, label }) => (
                    <div
                      key={label}
                      style={{
                        background: "rgba(192,132,252,0.06)",
                        border: "1px solid rgba(192,132,252,0.12)",
                        borderRadius: 999,
                        padding: "7px 16px",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <Icon size={13} color="#A78BFA" strokeWidth={1.8} />
                      <span
                        className="font-sans"
                        style={{ fontSize: 13, fontWeight: 500, color: "#9B8EC4" }}
                      >
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Start button */}
                <div style={{ textAlign: "center" }}>
                  <motion.button
                    onClick={() => { directionRef.current = 1; setCurrentStep(1); }}
                    className="quiz-start-btn font-heading"
                    style={{
                      background: "#C084FC",
                      color: "#0A0B1E",
                      border: "none",
                      borderRadius: 999,
                      padding: "20px 48px",
                      fontSize: 17,
                      fontWeight: 700,
                      cursor: "pointer",
                      boxShadow: "0 0 40px rgba(192,132,252,0.35)",
                      display: "inline-block",
                    }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Start Sleep Assessment →
                  </motion.button>
                  <p
                    className="font-sans"
                    style={{
                      fontSize: 12,
                      color: "#5B5280",
                      textAlign: "center",
                      marginTop: 14,
                    }}
                  >
                    No sign up required
                  </p>
                </div>
              </motion.div>
            )}

            {/* ── STEPS 1-5: QUESTIONS ── */}
            {currentStep >= 1 && currentStep <= 5 && currentQuestion && (
              <motion.div
                key={`question-${currentStep}`}
                initial={{ opacity: 0, x: directionRef.current > 0 ? 40 : -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: directionRef.current > 0 ? -40 : 40 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                {/* Progress bar */}
                <div style={{ marginBottom: 48 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 12,
                    }}
                  >
                    <span
                      className="font-sans"
                      style={{ fontSize: 13, fontWeight: 500, color: "#9B8EC4" }}
                    >
                      Question {currentStep} of 5
                    </span>
                    <span className="font-sans" style={{ fontSize: 12, color: "#5B5280" }}>
                      Sleep Quiz
                    </span>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: 6,
                      background: "rgba(192,132,252,0.1)",
                      borderRadius: 999,
                      overflow: "hidden",
                    }}
                  >
                    <motion.div
                      style={{
                        height: "100%",
                        borderRadius: 999,
                        background: "linear-gradient(90deg, #A78BFA, #C084FC)",
                      }}
                      initial={{ width: `${((currentStep - 1) / 5) * 100}%` }}
                      animate={{ width: `${(currentStep / 5) * 100}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Question card */}
                <div
                  style={{
                    background: "#111236",
                    border: "1px solid rgba(192,132,252,0.1)",
                    borderRadius: 28,
                    padding: "clamp(32px, 5vw, 48px)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Corner glow */}
                  <div
                    style={{
                      position: "absolute",
                      top: -60,
                      right: -60,
                      width: 200,
                      height: 200,
                      borderRadius: "50%",
                      background:
                        "radial-gradient(circle, rgba(192,132,252,0.08) 0%, transparent 70%)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* Question number badge */}
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 20,
                      background: "rgba(192,132,252,0.08)",
                      border: "1px solid rgba(192,132,252,0.15)",
                      borderRadius: 999,
                      padding: "5px 14px",
                    }}
                  >
                    <IconByName name={currentQuestion.icon} size={13} color="#C084FC" />
                    <span
                      className="font-sans"
                      style={{
                        fontSize: 12,
                        fontWeight: 500,
                        color: "#A78BFA",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      Question {currentStep}
                    </span>
                  </div>

                  {/* Question text */}
                  <h2
                    className="font-heading"
                    style={{
                      fontWeight: 600,
                      fontSize: "clamp(22px, 3vw, 26px)",
                      color: "#F5F3FF",
                      lineHeight: 1.4,
                      marginBottom: 10,
                    }}
                  >
                    {currentQuestion.question}
                  </h2>

                  {/* Context */}
                  <p
                    className="font-sans"
                    style={{
                      fontSize: 14,
                      color: "#9B8EC4",
                      lineHeight: 1.65,
                      marginBottom: 32,
                    }}
                  >
                    {currentQuestion.context}
                  </p>

                  {/* Options */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {currentQuestion.options.map((option, idx) => {
                      const isSelected =
                        selectedOption !== null
                          ? selectedOption === idx
                          : answers[currentStep] === option.score;
                      return (
                        <button
                          key={idx}
                          className={`quiz-option${isSelected ? " selected" : ""}`}
                          onClick={() => handleAnswer(currentStep, option.score, idx)}
                          style={{
                            background: "#0A0B1E",
                            border: "1.5px solid rgba(192,132,252,0.08)",
                            borderRadius: 16,
                            padding: "18px 22px",
                            display: "flex",
                            alignItems: "center",
                            gap: 16,
                            cursor: "pointer",
                            position: "relative",
                            overflow: "hidden",
                            textAlign: "left",
                            width: "100%",
                          }}
                        >
                          {/* Selected accent bar */}
                          {isSelected && (
                            <div
                              style={{
                                position: "absolute",
                                left: 0,
                                top: 0,
                                bottom: 0,
                                width: 3,
                                background: "linear-gradient(180deg, #C084FC, #A78BFA)",
                              }}
                            />
                          )}

                          {/* Radio circle */}
                          <div
                            style={{
                              width: 22,
                              height: 22,
                              flexShrink: 0,
                              borderRadius: "50%",
                              border: `1.5px solid ${isSelected ? "#C084FC" : "rgba(192,132,252,0.25)"}`,
                              background: isSelected ? "#C084FC" : "transparent",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              transition: "all 0.2s ease",
                            }}
                          >
                            {isSelected && (
                              <Check size={12} color="#0A0B1E" strokeWidth={3} />
                            )}
                          </div>

                          {/* Text content */}
                          <div style={{ flex: 1 }}>
                            <div
                              className="font-sans"
                              style={{
                                fontSize: 15,
                                fontWeight: 500,
                                color: isSelected ? "#F5F3FF" : "#9B8EC4",
                                transition: "color 0.2s ease",
                                marginBottom: 2,
                              }}
                            >
                              {option.text}
                            </div>
                            <div
                              className="font-sans"
                              style={{ fontSize: 12, color: "#5B5280" }}
                            >
                              {option.subtext}
                            </div>
                          </div>

                          {/* Score hint */}
                          <div
                            className="font-sans"
                            style={{ fontSize: 12, color: "#3D3A52", flexShrink: 0 }}
                          >
                            {option.score}/4
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Navigation row */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 32,
                  }}
                >
                  {/* Back button */}
                  {currentStep > 1 ? (
                    <button
                      onClick={goBack}
                      className="quiz-back-btn font-sans"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        color: "#5B5280",
                        fontSize: 14,
                        padding: "4px 0",
                      }}
                    >
                      <ChevronLeft size={16} />
                      Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {/* Step dots */}
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    {Array.from({ length: 5 }, (_, i) => {
                      const dotStep = i + 1;
                      const isCompleted = dotStep < currentStep;
                      const isCurrent = dotStep === currentStep;
                      return (
                        <motion.div
                          key={i}
                          style={{
                            height: 8,
                            borderRadius: 999,
                            background: isCompleted
                              ? "#C084FC"
                              : isCurrent
                              ? "#A78BFA"
                              : "rgba(192,132,252,0.2)",
                          }}
                          animate={{ width: isCompleted ? 20 : 8 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        />
                      );
                    })}
                  </div>

                  {/* Skip button */}
                  <button
                    onClick={skip}
                    className="quiz-skip-btn font-sans"
                    style={{
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      fontSize: 13,
                      color: "#3D3A52",
                      padding: "4px 0",
                    }}
                  >
                    Skip →
                  </button>
                </div>
              </motion.div>
            )}

            {/* ── STEP 6: RESULTS ── */}
            {currentStep === 6 && (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Score display card */}
                <div
                  style={{
                    background: "#111236",
                    border: `1px solid ${config.borderColor}`,
                    borderRadius: 28,
                    padding: "clamp(32px, 5vw, 48px)",
                    textAlign: "center",
                    marginBottom: 24,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Background category glow */}
                  <div
                    style={{
                      position: "absolute",
                      top: -80,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 400,
                      height: 300,
                      borderRadius: "50%",
                      background: `radial-gradient(ellipse, ${config.glowColor} 0%, transparent 70%)`,
                      pointerEvents: "none",
                    }}
                  />

                  {/* Score label */}
                  <p
                    className="font-sans"
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color: "#5B5280",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginBottom: 20,
                      position: "relative",
                    }}
                  >
                    Your Sleep Score
                  </p>

                  {/* Circular score */}
                  <div
                    style={{
                      width: 160,
                      height: 160,
                      borderRadius: "50%",
                      background: config.bgColor,
                      border: `2px solid ${config.borderColor}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 24px",
                      position: "relative",
                    }}
                  >
                    {/* SVG ring */}
                    <svg
                      width="160"
                      height="160"
                      style={{ position: "absolute", inset: 0 }}
                    >
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        fill="none"
                        stroke={config.color}
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={
                          ringAnimated
                            ? circumference * (1 - percentage / 100)
                            : circumference
                        }
                        style={{
                          transform: "rotate(-90deg)",
                          transformOrigin: "center",
                          transition: "stroke-dashoffset 1.5s ease-out",
                        }}
                      />
                    </svg>

                    {/* Count-up number */}
                    <span
                      className="font-heading"
                      style={{
                        fontSize: 48,
                        fontWeight: 800,
                        color: config.color,
                        lineHeight: 1,
                        position: "relative",
                        zIndex: 1,
                      }}
                    >
                      {displayScore}
                    </span>
                    <span
                      className="font-sans"
                      style={{
                        fontSize: 14,
                        color: "#5B5280",
                        position: "relative",
                        zIndex: 1,
                      }}
                    >
                      / 100
                    </span>
                  </div>

                  {/* Category label pill */}
                  <div
                    className="font-heading"
                    style={{
                      display: "inline-block",
                      background: config.bgColor,
                      border: `1px solid ${config.borderColor}`,
                      color: config.color,
                      borderRadius: 999,
                      padding: "6px 20px",
                      fontSize: 14,
                      fontWeight: 700,
                      marginBottom: 20,
                    }}
                  >
                    {config.label}
                  </div>

                  {/* Headline */}
                  <h2
                    className="font-heading"
                    style={{
                      fontWeight: 600,
                      fontSize: "clamp(20px, 3vw, 24px)",
                      color: "#F5F3FF",
                      lineHeight: 1.3,
                      marginBottom: 12,
                    }}
                  >
                    {config.headline}
                  </h2>

                  {/* Summary */}
                  <p
                    className="font-sans"
                    style={{
                      fontSize: 15,
                      color: "#9B8EC4",
                      maxWidth: 480,
                      margin: "0 auto",
                      lineHeight: 1.75,
                    }}
                  >
                    {config.summary}
                  </p>
                </div>

                {/* Answer breakdown */}
                <h3
                  className="font-heading"
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    color: "#F5F3FF",
                    marginBottom: 16,
                  }}
                >
                  Your answers breakdown
                </h3>

                {questions.map((q, idx) => {
                  const score = answers[idx + 1] ?? 0;
                  const selectedAnswer = q.options.find((o) => o.score === score);
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.06, duration: 0.4 }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        background: "#111236",
                        border: "1px solid rgba(192,132,252,0.06)",
                        borderRadius: 14,
                        padding: "14px 18px",
                        marginBottom: 8,
                      }}
                    >
                      {/* Icon */}
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          background: "rgba(192,132,252,0.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <IconByName name={q.icon} size={14} color="#C084FC" />
                      </div>

                      {/* Text */}
                      <div style={{ flex: 1 }}>
                        <div
                          className="font-sans"
                          style={{
                            fontSize: 13,
                            fontWeight: 500,
                            color: "#9B8EC4",
                            marginBottom: 3,
                          }}
                        >
                          {shortLabels[idx]}
                        </div>
                        <div
                          className="font-heading"
                          style={{ fontSize: 14, fontWeight: 600, color: "#F5F3FF" }}
                        >
                          {selectedAnswer?.text ?? "Skipped"}
                        </div>
                      </div>

                      {/* Score dots */}
                      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                        {Array.from({ length: 4 }, (_, i) => (
                          <div
                            key={i}
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              background:
                                i < score
                                  ? config.color
                                  : "rgba(192,132,252,0.15)",
                            }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  );
                })}

                {/* Recommendations */}
                <h3
                  className="font-heading"
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    color: "#F5F3FF",
                    marginTop: 24,
                    marginBottom: 16,
                  }}
                >
                  Recommended for you
                </h3>

                {config.recommendations.map((rec, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08, duration: 0.4 }}
                    className="rec-card"
                    style={{
                      background: "#111236",
                      border: "1px solid rgba(192,132,252,0.08)",
                      borderRadius: 20,
                      padding: 24,
                      marginBottom: 12,
                      display: "flex",
                      gap: 16,
                      alignItems: "flex-start",
                    }}
                  >
                    {/* Icon */}
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        flexShrink: 0,
                        background: "rgba(192,132,252,0.1)",
                        borderRadius: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <IconByName name={rec.icon} size={18} color="#C084FC" />
                    </div>

                    {/* Content */}
                    <div>
                      <div
                        className="font-heading"
                        style={{
                          fontSize: 16,
                          fontWeight: 600,
                          color: "#F5F3FF",
                          marginBottom: 6,
                        }}
                      >
                        {rec.title}
                      </div>
                      <div
                        className="font-sans"
                        style={{ fontSize: 13, color: "#9B8EC4", lineHeight: 1.7 }}
                      >
                        {rec.body}
                      </div>
                      {rec.cta && (
                        <Link
                          href={rec.cta.href}
                          className="rec-cta-link font-heading"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 5,
                            marginTop: 12,
                            fontSize: 13,
                            fontWeight: 600,
                            color: "#C084FC",
                            textDecoration: "none",
                          }}
                        >
                          {rec.cta.text}
                          <ArrowRight size={13} strokeWidth={2} />
                        </Link>
                      )}
                    </div>
                  </motion.div>
                ))}

                {/* Email capture */}
                <div
                  style={{
                    marginTop: 32,
                    background: "rgba(192,132,252,0.05)",
                    border: "1px solid rgba(192,132,252,0.12)",
                    borderRadius: 20,
                    padding: 28,
                  }}
                >
                  {!emailSubmitted ? (
                    <>
                      <h3
                        className="font-heading"
                        style={{
                          fontSize: 16,
                          fontWeight: 600,
                          color: "#F5F3FF",
                          marginBottom: 6,
                        }}
                      >
                        Save your sleep score
                      </h3>
                      <p
                        className="font-sans"
                        style={{
                          fontSize: 13,
                          color: "#9B8EC4",
                          marginBottom: 20,
                        }}
                      >
                        Get your full results by email plus personalised weekly tips based
                        on your score.
                      </p>
                      <div
                        style={{
                          display: "flex",
                          gap: 8,
                          flexWrap: "wrap",
                        }}
                      >
                        <input
                          type="email"
                          placeholder="your@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="quiz-email-input font-sans"
                          style={{
                            flex: 1,
                            minWidth: 200,
                            background: "#0A0B1E",
                            border: "1px solid rgba(192,132,252,0.15)",
                            borderRadius: 12,
                            padding: "13px 16px",
                            fontSize: 14,
                            color: "#F5F3FF",
                            fontFamily: "inherit",
                            transition: "border-color 0.2s ease",
                          }}
                        />
                        <button
                          onClick={async () => {
                            // Silent fail - show success regardless
                            try {
                              await fetch('/api/newsletter', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ email, source: 'sleep-quiz' }),
                              });
                            } catch {
                              // silent fail
                            }
                            setEmailSubmitted(true);
                          }}
                          className="font-heading"
                          style={{
                            background: "#C084FC",
                            color: "#0A0B1E",
                            border: "none",
                            borderRadius: 12,
                            padding: "13px 22px",
                            fontSize: 14,
                            fontWeight: 700,
                            cursor: "pointer",
                            whiteSpace: "nowrap",
                          }}
                        >
                          Send My Results →
                        </button>
                      </div>
                    </>
                  ) : (
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <CheckCircle2 size={24} color="#5DCAA5" strokeWidth={1.8} />
                      <span
                        className="font-heading"
                        style={{ fontSize: 16, fontWeight: 600, color: "#F5F3FF" }}
                      >
                        Results sent! Check your inbox.
                      </span>
                    </div>
                  )}
                </div>

                {/* Bottom action row */}
                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    flexWrap: "wrap",
                    justifyContent: "center",
                    marginTop: 32,
                  }}
                >
                  <button
                    onClick={retake}
                    className="quiz-retake font-heading"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      background: "transparent",
                      border: "1px solid rgba(192,132,252,0.3)",
                      borderRadius: 999,
                      padding: "12px 24px",
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#F5F3FF",
                      cursor: "pointer",
                    }}
                  >
                    <RotateCcw size={14} strokeWidth={2} />
                    Retake Quiz
                  </button>

                  {(category === "poor" || category === "fair") && (
                    <Link
                      href="/product"
                      className="quiz-product-btn font-heading"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        background: "#C084FC",
                        color: "#0A0B1E",
                        borderRadius: 999,
                        padding: "12px 24px",
                        fontSize: 14,
                        fontWeight: 700,
                        textDecoration: "none",
                        transition: "background 0.2s ease",
                      }}
                    >
                      Notify me when Melly launches →
                    </Link>
                  )}

                  <Link
                    href="/blog"
                    className="quiz-blog-btn font-heading"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      background: "transparent",
                      border: "1px solid rgba(192,132,252,0.3)",
                      borderRadius: 999,
                      padding: "12px 24px",
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#F5F3FF",
                      textDecoration: "none",
                      transition: "border-color 0.2s ease, background 0.2s ease",
                    }}
                  >
                    Explore the blog →
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
