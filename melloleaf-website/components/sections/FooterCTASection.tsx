"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useEffect } from "react";
import { Check, Moon, Sun } from "lucide-react";

// ─── Star positions ────────────────────────────────────────────────────────────

const stars = [
  { top: "10%",  left: "5%",   size: 2,   opacity: 0.5 },
  { top: "20%",  left: "15%",  size: 1.5, opacity: 0.35 },
  { top: "8%",   left: "35%",  size: 2,   opacity: 0.4 },
  { top: "15%",  left: "60%",  size: 1.5, opacity: 0.55 },
  { top: "25%",  left: "78%",  size: 2,   opacity: 0.3 },
  { top: "5%",   left: "88%",  size: 1.5, opacity: 0.5 },
  { top: "70%",  left: "8%",   size: 2,   opacity: 0.4 },
  { top: "80%",  left: "22%",  size: 1.5, opacity: 0.3 },
  { top: "75%",  left: "48%",  size: 2,   opacity: 0.45 },
  { top: "85%",  left: "65%",  size: 1.5, opacity: 0.35 },
  { top: "65%",  left: "82%",  size: 2,   opacity: 0.5 },
  { top: "90%",  left: "92%",  size: 1.5, opacity: 0.3 },
];

// ─── Trust items ───────────────────────────────────────────────────────────────

const trustItems = [
  "Non-habit forming",
  "100% natural ingredients",
  "Free shipping above ₹499",
];

// ─── Badge style ───────────────────────────────────────────────────────────────

const badgeStyle: React.CSSProperties = {
  background: "rgba(17,18,54,0.9)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid rgba(192,132,252,0.2)",
  borderRadius: 14,
  padding: "10px 14px",
  whiteSpace: "nowrap",
  display: "flex",
  alignItems: "center",
  gap: 6,
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function FooterCTASection() {
  // Trigger gradient-text CSS animation when headline enters view
  const headlineRef = useRef<HTMLSpanElement>(null);
  const headlineInView = useInView(headlineRef, { once: true });

  useEffect(() => {
    if (headlineInView && headlineRef.current) {
      headlineRef.current.classList.add("in-view");
    }
  }, [headlineInView]);

  return (
    <section
      className="relative overflow-hidden w-full"
      id="cta"
      style={{
        backgroundColor: "#08091A",
        borderTop: "1px solid rgba(192,132,252,0.06)",
        paddingTop:  "clamp(100px, 12vw, 160px)",
        paddingBottom: "clamp(80px, 10vw, 120px)",
      }}
    >
      {/* ── Background layers ── */}

      {/* Layer 1 - centered radial glow */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: 900, height: 600,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(192,132,252,0.14) 0%, rgba(167,139,250,0.06) 40%, transparent 70%)",
        }}
      />

      {/* Layer 2 - top edge gradient line */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          top: 0, left: 0, right: 0,
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(192,132,252,0.4) 30%, rgba(232,121,249,0.4) 50%, rgba(192,132,252,0.4) 70%, transparent)",
        }}
      />

      {/* Layer 3 - scattered stars */}
      {stars.map((s, i) => (
        <div
          key={i}
          aria-hidden
          className="absolute pointer-events-none rounded-full"
          style={{
            top: s.top, left: s.left,
            width: s.size, height: s.size,
            background: "rgba(255,255,255,0.6)",
            opacity: s.opacity,
          }}
        />
      ))}

      {/* Layer 4 - bottom fade */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          bottom: 0, left: 0, right: 0,
          height: 120,
          background: "linear-gradient(transparent, #08091A)",
        }}
      />

      {/* ── Content ── */}
      <div
        className="relative z-10 flex flex-col items-center text-center max-w-[800px] mx-auto px-6 md:px-12"
      >

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center"
          style={{ gap: 12, marginBottom: 24 }}
        >
          <div style={{ width: 40, height: 1, background: "rgba(192,132,252,0.4)" }} />
          <span
            className="font-sans uppercase tracking-[0.12em]"
            style={{ fontSize: 11, color: "#A78BFA" }}
          >
            ✦ Tonight is a good night to start
          </span>
          <div style={{ width: 40, height: 1, background: "rgba(192,132,252,0.4)" }} />
        </motion.div>

        {/* Main headline */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-heading block text-textPrimary"
            style={{
              fontWeight: 800,
              fontSize: "clamp(44px, 7vw, 72px)",
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            You&apos;ve been tired
          </motion.span>

          <motion.span
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="font-heading block"
            style={{
              fontWeight: 800,
              fontSize: "clamp(44px, 7vw, 72px)",
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            <span ref={headlineRef} className="gradient-text-animate">
              long enough.
            </span>
          </motion.span>
        </div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="font-sans text-textSecondary"
          style={{
            fontSize: "clamp(17px, 1.8vw, 20px)",
            maxWidth: 520,
            marginTop: 28,
            lineHeight: 1.8,
          }}
        >
          Join thousands of people who chose to sleep better and wake up as
          their best selves.{" "}
          <br className="hidden md:block" />
          <span style={{ color: "#F5F3FF", fontWeight: 500 }}>
            It starts tonight.
          </span>
        </motion.p>

        {/* Brand tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="font-heading italic"
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "#A78BFA",
            letterSpacing: "-0.02em",
            marginTop: 20,
          }}
        >
          ✦ Pop a Melly. Be your best slept self.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center justify-center flex-wrap"
          style={{ gap: 16, marginTop: 48 }}
        >
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/product"
              className="font-heading inline-block"
              style={{
                background: "#C084FC",
                color: "#0A0B1E",
                fontWeight: 700,
                fontSize: 17,
                borderRadius: 999,
                padding: "20px 48px",
                textDecoration: "none",
                boxShadow:
                  "0 0 0 1px rgba(192,132,252,0.5), 0 0 40px rgba(192,132,252,0.35), 0 0 80px rgba(192,132,252,0.15)",
                transition: "all 0.3s ease",
                display: "inline-block",
              }}
            >
              Shop Melly
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/sleep-quiz"
              className="font-heading ghost-cta inline-block"
              style={{
                border: "1px solid rgba(192,132,252,0.3)",
                color: "#A78BFA",
                fontWeight: 600,
                fontSize: 16,
                borderRadius: 999,
                padding: "20px 32px",
                textDecoration: "none",
                background: "transparent",
                transition: "all 0.25s ease",
                display: "inline-block",
              }}
            >
              Take the Sleep Quiz →
            </Link>
          </motion.div>
        </motion.div>

        {/* Trust row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="flex items-center justify-center flex-wrap"
          style={{ gap: 24, marginTop: 32 }}
        >
          {trustItems.map((item, i) => (
            <div key={item} className="flex items-center" style={{ gap: 24 }}>
              <span className="flex items-center font-sans" style={{ gap: 6, fontSize: 13, color: "#5B5280" }}>
                <span
                  className="flex items-center justify-center flex-shrink-0"
                  style={{
                    width: 18, height: 18,
                    background: "rgba(192,132,252,0.1)",
                    borderRadius: "50%",
                    padding: 2,
                  }}
                >
                  <Check size={10} style={{ color: "#A78BFA" }} />
                </span>
                {item}
              </span>
              {/* Dot separator - desktop only */}
              {i < trustItems.length - 1 && (
                <div
                  className="hidden md:block flex-shrink-0"
                  style={{
                    width: 3, height: 3,
                    borderRadius: "50%",
                    background: "rgba(192,132,252,0.2)",
                  }}
                />
              )}
            </div>
          ))}
        </motion.div>

        {/* Lifestyle image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative w-full overflow-hidden"
          style={{
            marginTop: 64,
            borderRadius: 24,
            border: "1px solid rgba(192,132,252,0.12)",
            boxShadow:
              "0 0 0 1px rgba(192,132,252,0.06), 0 40px 80px rgba(0,0,0,0.55), 0 0 60px rgba(192,132,252,0.1)",
            height: "clamp(260px, 40vw, 440px)",
          }}
        >
          {/* The image */}
          <Image
            src="/images/image-1.png"
            alt="Waking up refreshed after a great night's sleep"
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            style={{
              objectFit: "cover",
              objectPosition: "center 20%",
              // Slight cool shift to harmonise with the dark purple site
              filter: "saturate(0.88) brightness(0.92) hue-rotate(8deg)",
            }}
          />

          {/* Dark vignette overlay - top & bottom fade into section bg */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(8,9,26,0.35) 0%, transparent 25%, transparent 55%, rgba(8,9,26,0.92) 100%)",
            }}
          />

          {/* Lavender tint overlay - very subtle, ties to brand palette */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "rgba(167,139,250,0.06)",
              mixBlendMode: "overlay",
            }}
          />

          {/* Badge - bottom left: 30 min to sleep */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="absolute hidden md:block"
            style={{ left: 24, bottom: 28, zIndex: 10 }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="flex"
              style={badgeStyle}
            >
              <Moon size={13} style={{ color: "#C084FC", flexShrink: 0 }} />
              <span className="font-heading" style={{ fontWeight: 600, fontSize: 12, color: "#F5F3FF" }}>
                30 min to sleep
              </span>
            </motion.div>
          </motion.div>

          {/* Badge - top right: Wake up refreshed */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.85 }}
            className="absolute hidden md:block"
            style={{ right: 24, top: 24, zIndex: 10 }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              className="flex"
              style={badgeStyle}
            >
              <Sun size={13} style={{ color: "#C084FC", flexShrink: 0 }} />
              <span className="font-heading" style={{ fontWeight: 600, fontSize: 12, color: "#F5F3FF" }}>
                Wake up refreshed
              </span>
            </motion.div>
          </motion.div>

          {/* Bottom caption inside image */}
          <div
            className="absolute bottom-0 left-0 right-0 flex items-center justify-center"
            style={{ paddingBottom: 22, zIndex: 5 }}
          >
            <span
              className="font-heading italic"
              style={{ fontSize: 13, color: "rgba(245,243,255,0.55)", fontWeight: 500, letterSpacing: "0.04em" }}
            >
              This could be your morning.
            </span>
          </div>
        </motion.div>

        {/* Legal disclaimer */}
        <p
          className="font-sans text-center"
          style={{
            fontSize: 11,
            color: "#3D3A52",
            lineHeight: 1.7,
            maxWidth: 560,
            marginTop: 48,
          }}
        >
          Not for medicinal use. This product is not intended to diagnose,
          treat, cure, or prevent any disease. MelloLeaf Wellness LLP ·
          Kozhikode, Kerala, India · Est. 2025
        </p>

      </div>
    </section>
  );
}
