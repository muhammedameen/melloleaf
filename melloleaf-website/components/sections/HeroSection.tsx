"use client";

import { motion } from "framer-motion";
import { Moon, Leaf } from "lucide-react";
import Image from "next/image";


// ─── Static data ────────────────────────────────────────────────────────────

type StarDot = {
  w: number; h: number;
  top: string;
  right?: string;
  left?: string;
  opacity: number;
};

const starDots: StarDot[] = [
  { w: 2, h: 2, top: "15%", right: "25%", opacity: 0.18 },
  { w: 1, h: 1, top: "25%", right: "10%", opacity: 0.15 },
  { w: 2, h: 2, top: "40%", right: "35%", opacity: 0.20 },
  { w: 1, h: 1, top: "60%", right: "15%", opacity: 0.18 },
  { w: 2, h: 2, top: "80%", right: "40%", opacity: 0.15 },
  { w: 1, h: 1, top: "30%", right: "5%",  opacity: 0.18 },
  { w: 2, h: 2, top: "10%", right: "45%", opacity: 0.20 },
  { w: 1, h: 1, top: "50%", right: "3%",  opacity: 0.15 },
  { w: 2, h: 2, top: "70%", left: "10%",  opacity: 0.18 },
  { w: 1, h: 1, top: "15%", left: "5%",   opacity: 0.15 },
];

const trustBadges = ["🌿 Non-habit forming", "✨ 100% Natural", "☀️ No morning grogginess"];

// glass-card style from design
const glassStyle: React.CSSProperties = {
  background: "rgba(50,51,72,0.2)",
  backdropFilter: "blur(32px)",
  WebkitBackdropFilter: "blur(32px)",
  border: "1px solid rgba(148,142,157,0.15)",
};

// glow-shadow from design
const glowShadow: React.CSSProperties = {
  boxShadow: "0 0 25px 0 rgba(206,189,255,0.25)",
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center pt-20 overflow-hidden"
      style={{
        backgroundColor: "#0A0B1E",
        backgroundImage:
          "radial-gradient(circle at 2px 2px, rgba(245,243,255,0.05) 1px, transparent 0)",
        backgroundSize: "40px 40px",
      }}
    >
      {/* ── Crescent moon ── */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          top: 40, right: -50,
          width: 300, height: 300,
          borderRadius: "50%",
          boxShadow: "25px 25px 0 0 rgba(167,139,250,0.05)",
          transform: "rotate(-35deg)",
          border: "1px solid rgba(167,139,250,0.04)",
          opacity: 0.05,
        }}
      />

      {/* ── Star dots ── */}
      {starDots.map((dot, i) => (
        <div
          key={i}
          aria-hidden
          className="absolute rounded-full pointer-events-none"
          style={{
            width: dot.w, height: dot.h,
            top: dot.top, right: dot.right, left: dot.left,
            opacity: dot.opacity,
            backgroundColor: "#F5F3FF",
          }}
        />
      ))}

      {/* ── Celestial glow blobs ── */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[100px] pointer-events-none bg-surface opacity-5" />

      {/* ── Main grid ── */}
      <div className="max-w-[1440px] mx-auto w-full px-6 md:px-12 grid grid-cols-1 md:grid-cols-[55%_45%] items-center gap-12 relative z-10">

        {/* ── LEFT COLUMN ── */}
        <div className="flex flex-col gap-8 relative">

          {/* Eyebrow + Headline */}
          <div className="relative z-10 flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span
                className="font-sans uppercase tracking-[0.12em]"
                style={{ fontSize: 11, color: "#A78BFA" }}
              >
                ✦ Natural Sleep Supplements
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-heading font-extrabold text-[42px] md:text-[68px] leading-[1.02] text-textPrimary" style={{ letterSpacing: "-0.03em" }}
            >
              You deserve to <br />
              sleep better. <br />
              <span className="text-lavender italic font-bold" style={{ letterSpacing: "-0.02em" }}>Every night.</span>
            </motion.h1>
          </div>

          {/* "Pop a Melly" callout + body copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex flex-col gap-4 relative z-10"
          >
            {/* Callout + tagline - same line, center-aligned */}
            <div className="flex items-center gap-3 flex-wrap">
              <Image
                src="/images/melloleaf-favicon.png"
                alt=""
                width={26}
                height={26}
                unoptimized
              />
              <span className="text-[26px] font-bold text-accent font-heading leading-none">
                Pop a Melly.
              </span>
              <span className="text-[26px] font-bold text-accent font-heading leading-none">
                Be your best slept self.
              </span>
            </div>

            <p className="text-textSecondary text-[17px] leading-[1.75] max-w-[480px] font-sans mt-1">
              One small gummy, 30 minutes before bed - and wake up refreshed.
              Natural, non-habit forming, crafted for people who actually want
              to <s className="opacity-40">sleep</s> live well.
            </p>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap gap-2.5 relative z-10"
          >
            {trustBadges.map((badge) => (
              <span
                key={badge}
                className="px-4 py-2 rounded-full border border-accent/20 bg-accent/5 text-lavender text-[12px] font-medium tracking-wide flex items-center gap-2 font-sans"
              >
                {badge}
              </span>
            ))}
          </motion.div>

          {/* CTA cluster */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.65 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 relative z-10"
          >
            <motion.a
              href="/product"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-9 py-4 bg-accent text-background font-heading font-bold rounded-full text-[17px] transition-colors duration-300 hover:bg-accentBright cursor-pointer"
              style={glowShadow}
            >
              Meet Melly
            </motion.a>

            <motion.a
              href="/#why-sleep"
              whileHover={{ scale: 1.02 }}
              className="px-7 py-4 border border-accent/30 text-lavender font-heading font-medium rounded-full flex items-center gap-2 text-[17px] transition-all duration-300 hover:border-accent/60 hover:text-textPrimary cursor-pointer"
            >
              Why sleep matters →
            </motion.a>
          </motion.div>

          {/* Launch badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex items-center gap-2 relative z-10"
          >
            <span className="text-textTertiary text-[13px] font-sans">
              ✦ Launching in India soon
            </span>
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN - Visuals ── */}
        <div className="relative h-[500px] md:h-[700px] flex items-center justify-center">

          {/* Deep radial glow - large, soft, centred behind bottle */}
          <div
            aria-hidden
            className="absolute pointer-events-none"
            style={{
              top: "50%", left: "50%",
              transform: "translate(-50%, -50%)",
              width: 560, height: 560,
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(192,132,252,0.22) 0%, rgba(167,139,250,0.10) 45%, transparent 75%)",
              filter: "blur(40px)",
            }}
          />
          {/* Secondary inner glow - more saturated core */}
          <div
            aria-hidden
            className="absolute pointer-events-none"
            style={{
              top: "45%", left: "50%",
              transform: "translate(-50%, -50%)",
              width: 280, height: 320,
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(192,132,252,0.18) 0%, transparent 70%)",
              filter: "blur(24px)",
            }}
          />

          {/* Floating product container */}
          <div className="relative z-20 group">

            {/* Gummy bears spilling - top */}
            <div className="absolute -top-16 left-1/2 -translate-x-1/2 flex gap-2 pointer-events-none">
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [12, 15, 12] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-8 h-8 bg-purple-400/40 blur-[1px] rounded-lg"
              />
              <motion.div
                animate={{ y: [0, -20, 0], rotate: [-12, -15, -12] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="w-8 h-8 bg-purple-400/40 blur-[1px] rounded-lg translate-y-6"
              />
            </div>

            {/* Main bottle */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <motion.div
                whileHover={{ y: -16 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative cursor-default"
              >
                <Image
                  src="/images/melly-2.png"
                  alt="Melly - Natural Sleep Gummy"
                  width={320}
                  height={440}
                  priority
                  style={{
                    width: 300,
                    height: "auto",
                    maskImage:
                      "radial-gradient(ellipse 88% 80% at 50% 46%, black 0%, black 35%, rgba(0,0,0,0.95) 50%, rgba(0,0,0,0.75) 62%, rgba(0,0,0,0.45) 74%, rgba(0,0,0,0.18) 85%, rgba(0,0,0,0.05) 93%, transparent 100%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 88% 80% at 50% 46%, black 0%, black 35%, rgba(0,0,0,0.95) 50%, rgba(0,0,0,0.75) 62%, rgba(0,0,0,0.45) 74%, rgba(0,0,0,0.18) 85%, rgba(0,0,0,0.05) 93%, transparent 100%)",
                    filter: "drop-shadow(0 0 48px rgba(192,132,252,0.35)) drop-shadow(0 20px 60px rgba(10,11,30,0.7))",
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Gummy bears spilling - bottom right */}
            <div className="absolute -bottom-4 -right-8 flex gap-2 pointer-events-none">
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [45, 48, 45] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="w-10 h-10 bg-purple-400/40 blur-[1px] rounded-lg"
              />
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [-12, -15, -12] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="w-10 h-10 bg-purple-400/40 blur-[1px] rounded-lg"
              />
            </div>
          </div>

          {/* Floating stat card 1 - top right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute top-[20%] right-[-10%] z-30 hidden md:block"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="px-6 py-5 rounded-2xl flex items-start gap-4 max-w-[200px]"
              style={glassStyle}
            >
              <div className="bg-accent/20 p-2 rounded-lg text-accent flex-shrink-0">
                <Moon size={20} />
              </div>
              <div>
                <p className="text-[14px] font-bold text-textPrimary leading-tight font-heading">
                  Falls asleep faster
                </p>
                <p className="text-[12px] text-lavender/80 mt-1 font-sans">in 30 minutes</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Floating stat card 2 - bottom left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0 }}
            className="absolute bottom-[25%] left-[-15%] z-30 hidden md:block"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="px-6 py-5 rounded-2xl flex items-start gap-4 max-w-[200px]"
              style={glassStyle}
            >
              <div className="bg-accent/20 p-2 rounded-lg text-accent flex-shrink-0">
                <Leaf size={20} />
              </div>
              <div>
                <p className="text-[14px] font-bold text-textPrimary leading-tight font-heading">
                  100% Natural
                </p>
                <p className="text-[12px] text-lavender/80 mt-1 font-sans">No harsh chemicals</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator - desktop only ── */}
      <div className="absolute bottom-8 left-0 w-full hidden md:flex flex-col items-center justify-center gap-4 z-40 pointer-events-none">
        <span className="text-lavender font-heading text-[10px] tracking-[0.2em] uppercase font-bold">
          SCROLL TO DISCOVER
        </span>
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12"
          style={{
            background: "linear-gradient(to bottom, rgba(167,139,250,0.6), transparent)",
          }}
        />
      </div>
    </section>
  );
}
