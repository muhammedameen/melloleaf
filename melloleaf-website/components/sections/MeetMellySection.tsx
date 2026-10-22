"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { Leaf, Moon, Wind, Flower2, Sun, Check } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const ingredients = [
  {
    icon: Moon,
    image: "/images/melatonin.jpeg",
    name: "Melatonin",
    desc: "Your body's natural sleep hormone, gently reinforced to signal your brain it's time to wind down.",
  },
  {
    icon: Wind,
    image: "/images/Ashwagandha.jpeg",
    name: "Ashwagandha",
    desc: "An adaptogen that lowers cortisol, quiets a racing mind, and eases your body into deep calm.",
  },
  {
    icon: Flower2,
    image: "/images/Chamomile_flowers.jpeg",
    name: "Chamomile Extract",
    desc: "A time-tested natural relaxant that soothes the nervous system and prepares your body for sleep.",
  },
  {
    icon: Sun,
    image: "/images/vitaminb6.jpeg",
    name: "Vitamin B6",
    desc: "Supports healthy sleep cycles and ensures you wake up clear-headed with zero morning grogginess.",
  },
];

const benefits = [
  { value: "30 min", label: "to feel the difference" },
  { value: "0", label: "habit-forming ingredients" },
  { value: "100%", label: "natural formulation" },
  { value: "7–9 hrs", label: "of quality sleep, nightly" },
];

const trustItems = [
  "Free shipping above ₹499",
  "30-day return policy",
  "Made in India",
];

// ─── Animation variants ───────────────────────────────────────────────────────

const ingredientContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const ingredientRow: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

// ─── Glassmorphism badge style ─────────────────────────────────────────────────

const badgeStyle: React.CSSProperties = {
  background: "#111236",
  border: "1px solid rgba(192,132,252,0.22)",
  borderRadius: 16,
  padding: "14px 18px",
  boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function MeetMellySection() {
  return (
    <section
      id="meet-melly"
      className="relative w-full"
      style={{
        backgroundColor: "#0A0B1E",
        borderTop: "1px solid rgba(192,132,252,0.06)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <span
            className="font-sans uppercase tracking-[0.12em]"
            style={{ fontSize: 11, color: "#A78BFA" }}
          >
            ✦ The Solution
          </span>

          <h2
            className="font-heading mt-5 text-textPrimary"
            style={{ fontWeight: 600, fontSize: "clamp(34px, 4.5vw, 52px)", lineHeight: 1.15 }}
          >
            A better night starts
            <br />
            with{" "}
            <span style={{ color: "#C084FC" }}>one small decision.</span>
          </h2>

          <p
            className="font-sans mx-auto mt-5 text-textSecondary"
            style={{ fontSize: "clamp(16px, 1.5vw, 18px)", maxWidth: 560, lineHeight: 1.75 }}
          >
            Melly gummies are made for people who want to sleep well without
            the fear of dependency, next-day fog, or harsh chemicals. Just
            natural, effective rest - every single night.
          </p>
        </motion.div>

        {/* ── Two-column product showcase ── */}
        <div
          className="flex flex-col md:flex-row items-center"
          style={{ marginTop: 80, gap: "clamp(48px, 6vw, 80px)" }}
        >

          {/* ── LEFT: Product visual ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-center justify-center w-full md:w-[45%] flex-shrink-0"
          >
            {/*
              Inner anchor: fixed-size container that all badges are
              positioned relative to. Overflow visible so badges can
              hang outside.
            */}
            <div className="relative" style={{ width: 360, height: 480 }}>

              {/* Background glow - centered behind image */}
              <div
                aria-hidden
                className="absolute pointer-events-none"
                style={{
                  width: 480,
                  height: 480,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(192,132,252,0.18) 0%, rgba(167,139,250,0.08) 45%, transparent 70%)",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  zIndex: 0,
                }}
              />

              {/* Floating product image - entrance + float */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 flex items-center justify-center z-10"
              >
                <motion.div
                  animate={{ y: [0, -14, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image
                    src="/images/melly_hero.jpeg"
                    alt="Melly Natural Sleep Gummies"
                    width={360}
                    height={460}
                    style={{
                      objectFit: "contain",
                      width: 340,
                      height: "auto",
                      // Dissolve hard rectangular studio edges into the dark bg
                      maskImage:
                        "radial-gradient(ellipse 82% 80% at 50% 46%, black 28%, rgba(0,0,0,0.85) 50%, rgba(0,0,0,0.3) 72%, transparent 100%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 82% 80% at 50% 46%, black 28%, rgba(0,0,0,0.85) 50%, rgba(0,0,0,0.3) 72%, transparent 100%)",
                    }}
                  />
                </motion.div>
              </motion.div>

              {/* Badge - top right, anchored to image container */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute hidden md:block"
                style={{ top: 40, right: -24, zIndex: 20, ...badgeStyle }}
              >
                <div className="flex items-center">
                  <Leaf size={14} style={{ color: "#C084FC" }} />
                  <span
                    className="font-heading ml-1.5 text-textPrimary"
                    style={{ fontWeight: 600, fontSize: 13 }}
                  >
                    100% Natural
                  </span>
                </div>
                <p className="font-sans mt-1" style={{ fontSize: 11, color: "#9B8EC4" }}>
                  No harsh chemicals
                </p>
              </motion.div>

              {/* Badge - bottom left, anchored to image container */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="absolute hidden md:block"
                style={{ bottom: 60, left: -24, zIndex: 20, ...badgeStyle }}
              >
                <div className="flex items-center">
                  <Moon size={14} style={{ color: "#C084FC" }} />
                  <span
                    className="font-heading ml-1.5 text-textPrimary"
                    style={{ fontWeight: 600, fontSize: 13 }}
                  >
                    Non-habit forming
                  </span>
                </div>
                <p className="font-sans mt-1" style={{ fontSize: 11, color: "#9B8EC4" }}>
                  Safe for nightly use
                </p>
              </motion.div>

            </div>
          </motion.div>

          {/* ── RIGHT: Product details ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col w-full md:w-[55%]"
          >
            {/* Product name */}
            <div>
              <span
                className="font-sans uppercase tracking-[0.08em]"
                style={{ fontSize: 13, color: "#5B5280" }}
              >
                Introducing
              </span>
              <h3
                className="font-heading text-textPrimary"
                style={{ fontWeight: 700, fontSize: 56, lineHeight: 1, marginTop: 8 }}
              >
                Melly
              </h3>
              <p
                className="font-sans tracking-[0.04em]"
                style={{ fontSize: 16, color: "#A78BFA", marginTop: 6 }}
              >
                Natural Sleep Gummies
              </p>
            </div>

            {/* Divider */}
            <div
              style={{
                width: 48,
                height: 1,
                background: "rgba(192,132,252,0.4)",
                margin: "28px 0",
              }}
            />

            {/* Description */}
            <p
              className="font-sans text-textSecondary"
              style={{ fontSize: 16, lineHeight: 1.8, maxWidth: 440 }}
            >
              One gummy. Thirty minutes before bed. That&apos;s your new sleep
              ritual. Melly combines the most effective natural sleep
              ingredients into a single delicious gummy - so you can fall
              asleep faster, sleep deeper, and wake up feeling genuinely
              refreshed.
            </p>

            {/* Ingredient cards */}
            <motion.div
              variants={ingredientContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col mt-9"
              style={{ gap: 12 }}
            >
              {ingredients.map(({ icon: Icon, image, name, desc }) => (
                <motion.div
                  key={name}
                  variants={ingredientRow}
                  className="ingredient-row flex items-start rounded-[14px]"
                  style={{
                    background: "#111236",
                    border: "1px solid rgba(192,132,252,0.08)",
                    padding: "16px 20px",
                    gap: 16,
                    transition: "all 0.25s ease",
                  }}
                >
                  <div
                    className="flex items-center justify-center rounded-[10px] flex-shrink-0"
                    style={{
                      width: 36,
                      height: 36,
                      background: "rgba(192,132,252,0.1)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="36px"
                      style={{ objectFit: "cover", filter: "saturate(0.6) brightness(0.4)" }}
                    />
                    <div style={{ position: "relative", zIndex: 1 }}>
                      <Icon size={16} style={{ color: "#C084FC" }} />
                    </div>
                  </div>
                  <div>
                    <p
                      className="font-heading text-textPrimary"
                      style={{ fontWeight: 600, fontSize: 14 }}
                    >
                      {name}
                    </p>
                    <p
                      className="font-sans text-textSecondary"
                      style={{ fontSize: 13, marginTop: 3, lineHeight: 1.5 }}
                    >
                      {desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA row */}
            <div
              className="flex flex-col sm:flex-row items-start sm:items-center"
              style={{ marginTop: 36, gap: 16 }}
            >
              <motion.a
                href="/product"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="font-heading rounded-full text-background"
                style={{
                  background: "#C084FC",
                  color: "#0A0B1E",
                  fontWeight: 600,
                  fontSize: 15,
                  padding: "16px 32px",
                  boxShadow: "0 0 28px rgba(192,132,252,0.35)",
                  textDecoration: "none",
                  transition: "background 0.25s ease",
                  display: "inline-block",
                }}
              >
                Shop Melly
              </motion.a>

              <motion.a
                href="/ingredients"
                whileHover={{ scale: 1.01 }}
                className="ghost-cta font-heading"
                style={{
                  border: "1px solid rgba(192,132,252,0.3)",
                  color: "#A78BFA",
                  borderRadius: 999,
                  padding: "16px 24px",
                  fontSize: 15,
                  fontWeight: 500,
                  transition: "all 0.25s ease",
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                See all ingredients →
              </motion.a>
            </div>

            {/* Trust micro-copy */}
            <div
              className="flex flex-wrap items-center"
              style={{ marginTop: 16, gap: "12px 20px" }}
            >
              {trustItems.map((item) => (
                <span
                  key={item}
                  className="flex items-center font-sans"
                  style={{ fontSize: 12, color: "#5B5280", gap: 6 }}
                >
                  <Check size={12} style={{ color: "#C084FC", flexShrink: 0 }} />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Benefits bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ marginTop: 100 }}
        >
          <div
            className="rounded-3xl"
            style={{
              background: "#111236",
              border: "1px solid rgba(192,132,252,0.1)",
              padding: "clamp(32px, 3vw, 40px) clamp(24px, 4vw, 48px)",
            }}
          >
            {/* Desktop: 4-col with dividers | Mobile: 2-col grid */}
            <div className="hidden md:flex">
              {benefits.map((b, i) => (
                <div
                  key={b.label}
                  className="flex flex-col items-center text-center flex-1"
                  style={{
                    padding: "0 32px",
                    borderRight:
                      i < benefits.length - 1
                        ? "1px solid rgba(192,132,252,0.08)"
                        : "none",
                  }}
                >
                  <span
                    className="font-heading"
                    style={{ fontWeight: 700, fontSize: 36, color: "#C084FC" }}
                  >
                    {b.value}
                  </span>
                  <span
                    className="font-sans text-textSecondary"
                    style={{ fontSize: 13, marginTop: 6, lineHeight: 1.5 }}
                  >
                    {b.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Mobile: 2-column grid */}
            <div className="grid grid-cols-2 gap-8 md:hidden">
              {benefits.map((b) => (
                <div key={b.label} className="flex flex-col items-center text-center">
                  <span
                    className="font-heading"
                    style={{ fontWeight: 700, fontSize: 36, color: "#C084FC" }}
                  >
                    {b.value}
                  </span>
                  <span
                    className="font-sans text-textSecondary"
                    style={{ fontSize: 13, marginTop: 6, lineHeight: 1.5 }}
                  >
                    {b.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
