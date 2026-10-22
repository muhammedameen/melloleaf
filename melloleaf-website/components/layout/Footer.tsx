"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ChevronRight,
  Copyright,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
} from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const productLinks = [
  { label: "Melly Gummies", href: "/product" },
  { label: "Ingredients",   href: "/ingredients" },
  { label: "How It Works",  href: "/#how-it-works" },
  { label: "Shop Now",      href: "/product" },
];

const learnLinks = [
  { label: "Sleep Science",      href: "/sleep-science" },
  { label: "Sleep Quiz",         href: "/sleep-quiz" },
  { label: "Blog & Guides",      href: "/blog" },
  { label: "Sleep Hygiene Tips", href: "/blog/sleep-hygiene-tips" },
  { label: "About Melatonin",    href: "/blog/melatonin-guide" },
  { label: "NSF Research",       href: "https://www.thensf.org", external: true },
];

const companyLinks = [
  { label: "About Us",    href: "/about" },
  { label: "Our Mission", href: "/about#mission" },
  { label: "Contact Us",  href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use",   href: "/terms" },
];


// ─── Sub-components ───────────────────────────────────────────────────────────

function FooterLink({ label, href, external = false }: { label: string; href: string; external?: boolean }) {
  const [hovered, setHovered] = useState(false);
  const props = external ? { target: "_blank" as const, rel: "noopener noreferrer" } : {};
  return (
    <Link
      href={href}
      {...props}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex items-center font-sans w-fit"
      style={{
        fontSize: 14,
        color: hovered ? "#F5F3FF" : "#9B8EC4",
        textDecoration: "none",
        gap: hovered ? 10 : 6,
        transition: "all 0.2s ease",
      }}
    >
      <ChevronRight size={12} style={{ color: "#C084FC", opacity: hovered ? 1 : 0, transition: "opacity 0.2s ease", flexShrink: 0 }} />
      {label}
    </Link>
  );
}

function ColHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4
      className="font-heading uppercase tracking-[0.08em] text-textPrimary"
      style={{ fontWeight: 600, fontSize: 13, marginBottom: 20, paddingBottom: 12, borderBottom: "1px solid rgba(192,132,252,0.08)" }}
    >
      {children}
    </h4>
  );
}

function ContactIcon({ icon: Icon }: { icon: React.ElementType }) {
  return (
    <div className="flex items-center justify-center flex-shrink-0" style={{ width: 28, height: 28, background: "rgba(192,132,252,0.08)", borderRadius: 8 }}>
      <Icon size={13} style={{ color: "#C084FC" }} />
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function Footer() {
  return (
    <footer role="contentinfo" className="relative overflow-hidden w-full" style={{ background: "#08091A" }}>

      {/* Top decorative border */}
      <div aria-hidden style={{ height: 1, width: "100%", background: "linear-gradient(90deg, transparent 0%, rgba(192,132,252,0.3) 20%, rgba(232,121,249,0.4) 50%, rgba(192,132,252,0.3) 80%, transparent 100%)" }} />

      {/* Ambient glow */}
      <div aria-hidden className="absolute pointer-events-none" style={{ top: 0, left: "20%", width: 500, height: 300, background: "radial-gradient(ellipse, rgba(192,132,252,0.04) 0%, transparent 70%)" }} />

      {/* ── MAIN CONTENT (nav grid + address) ── */}
      <div
        className="relative z-10 max-w-[1200px] mx-auto px-6"
        style={{ paddingTop: "clamp(60px, 7vw, 80px)" }}
      >
        {/* ── Nav grid: 4 columns ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]" style={{ gap: "clamp(40px, 5vw, 64px)" }}>

          {/* Brand */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <Link href="/" className="inline-block" style={{ marginBottom: 20 }}>
              <Image src="/images/melloleaf-logo.png" alt="MelloLeaf Wellness" width={160} height={63} sizes="160px" />
            </Link>
            <p className="font-heading italic" style={{ fontSize: 15, fontWeight: 500, color: "#9B8EC4", lineHeight: 1.6, maxWidth: 260, marginBottom: 16 }}>
              Sleep better. Be your best slept self.
            </p>
            <p className="font-sans" style={{ fontSize: 13, color: "#5B5280", lineHeight: 1.75, maxWidth: 280, marginBottom: 32 }}>
              MelloLeaf Wellness LLP is an Indian wellness brand making natural, non-habit forming sleep supplements for people who take their rest seriously.
            </p>
          </motion.div>

          {/* Product */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.1 }}>
            <ColHeading>Product</ColHeading>
            <div className="flex flex-col" style={{ gap: 12 }}>
              {productLinks.map((l) => <FooterLink key={l.href + l.label} {...l} />)}
            </div>
          </motion.div>

          {/* Learn */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }}>
            <ColHeading>Learn</ColHeading>
            <div className="flex flex-col" style={{ gap: 12 }}>
              {learnLinks.map((l) => <FooterLink key={l.href + l.label} {...l} />)}
            </div>
          </motion.div>

          {/* Company */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.3 }}>
            <ColHeading>Company</ColHeading>
            <div className="flex flex-col" style={{ gap: 12 }}>
              {companyLinks.map((l) => <FooterLink key={l.href + l.label} {...l} />)}
            </div>
            <p className="font-sans flex items-center" style={{ fontSize: 12, color: "#5B5280", marginTop: 24, gap: 6 }}>
              Made in India 🇮🇳
            </p>
          </motion.div>
        </div>

        {/* ── Address + Contact row (inside main container, before bottom bar) ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1px_1fr]"
          style={{
            marginTop: 56,
            paddingTop: 40,
            paddingBottom: 48,
            borderTop: "1px solid rgba(192,132,252,0.07)",
            gap: "clamp(32px, 4vw, 56px)",
            alignItems: "start",
          }}
        >
          {/* Office */}
          <div>
            <div className="flex items-center" style={{ gap: 7, marginBottom: 14 }}>
              <MapPin size={12} style={{ color: "#A78BFA", flexShrink: 0 }} />
              <span className="font-sans uppercase tracking-[0.1em]" style={{ fontSize: 10, fontWeight: 600, color: "#5B5280" }}>Our Office</span>
            </div>
            <div className="font-sans" style={{ lineHeight: 1.85 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: "#D4CFEE", marginBottom: 2 }}>MelloLeaf Wellness LLP</p>
              <p style={{ fontSize: 13, color: "#5B5280" }}>HeadQ Pvt Ltd, 1302, 3rd Floor</p>
              <p style={{ fontSize: 13, color: "#5B5280" }}>Hilite Business Park, Palazhi</p>
              <p style={{ fontSize: 13, color: "#5B5280" }}>Calicut, Kerala - 673014</p>
            </div>
            <a
              href="https://maps.app.goo.gl/cstiboMLunujxKny9"
              target="_blank"
              rel="noopener noreferrer"
              className="directions-link flex items-center font-sans"
              style={{ gap: 5, marginTop: 12, fontSize: 12, fontWeight: 500, color: "#7C6FA0", textDecoration: "none", width: "fit-content", transition: "color 0.2s ease" }}
            >
              Get Directions
              <ExternalLink size={10} style={{ flexShrink: 0 }} />
            </a>
          </div>

          {/* Vertical divider - desktop only */}
          <div className="hidden lg:block" style={{ width: 1, background: "rgba(192,132,252,0.07)", alignSelf: "stretch" }} />

          {/* Contact */}
          <div>
            <div className="flex items-center" style={{ gap: 7, marginBottom: 14 }}>
              <Phone size={12} style={{ color: "#A78BFA", flexShrink: 0 }} />
              <span className="font-sans uppercase tracking-[0.1em]" style={{ fontSize: 10, fontWeight: 600, color: "#5B5280" }}>Get In Touch</span>
            </div>

            <div className="flex flex-col" style={{ gap: 10 }}>
              <a href="tel:+919539512022" className="contact-phone flex items-center font-sans" style={{ gap: 10, textDecoration: "none", width: "fit-content" }}>
                <ContactIcon icon={Phone} />
                <span style={{ fontSize: 14, fontWeight: 600, color: "#D4CFEE", transition: "color 0.2s ease" }}>+91 95395 12022</span>
              </a>

              <a href="mailto:hello@melloleaf.in" className="contact-email flex items-center font-sans" style={{ gap: 10, textDecoration: "none", width: "fit-content" }}>
                <ContactIcon icon={Mail} />
                <span style={{ fontSize: 13, color: "#5B5280", transition: "color 0.2s ease" }}>hello@melloleaf.in</span>
              </a>
            </div>

            <Link
              href="/contact"
              className="contact-cta-btn font-sans"
              style={{ background: "rgba(192,132,252,0.07)", border: "1px solid rgba(192,132,252,0.15)", color: "#7C6FA0", borderRadius: 999, padding: "7px 16px", fontSize: 12, fontWeight: 500, textDecoration: "none", display: "inline-block", marginTop: 16, transition: "all 0.2s ease" }}
            >
              Send us a message →
            </Link>
          </div>
        </motion.div>
      </div>

      {/* ── Bottom bar ── */}
      <div style={{ borderTop: "1px solid rgba(192,132,252,0.06)" }}>
        <div
          className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between"
          style={{ padding: "20px 24px", gap: 12 }}
        >
          {/* Copyright */}
          <div className="flex items-center justify-center md:justify-start" style={{ gap: 6 }}>
            <Copyright size={11} style={{ color: "#3D3A52", flexShrink: 0 }} />
            <span className="font-sans" style={{ fontSize: 11, color: "#3D3A52" }}>
              2025 MelloLeaf Wellness LLP. All rights reserved.
            </span>
          </div>

          {/* Legal links */}
          <div className="flex flex-wrap items-center justify-center" style={{ gap: "6px 16px" }}>
            {legalLinks.map(({ label, href }) => (
              <Link key={href} href={href} className="font-sans legal-link" style={{ fontSize: 11, color: "#3D3A52", textDecoration: "none", transition: "color 0.2s ease" }}>
                {label}
              </Link>
            ))}
          </div>

          {/* FSSAI badge */}
          <div className="flex items-center justify-center md:justify-end" style={{ gap: 6 }}>
            <Image
              src="/images/fssai.png"
              alt="FSSAI Licensed"
              width={58}
              height={34}
              style={{
                filter: "grayscale(1) brightness(0.45)",
                opacity: 0.75,
              }}
            />
            <span className="font-sans" style={{ fontSize: 10, color: "#3D3A52", fontWeight: 500 }}>
              Licensed
            </span>
          </div>
        </div>
      </div>

      {/* ── Legal disclaimer ── */}
      <div style={{ background: "#060714", padding: "12px 24px" }}>
        <p className="font-sans text-center mx-auto" style={{ fontSize: 10, color: "#2D2A3E", lineHeight: 1.7, maxWidth: 700 }}>
          Not for medicinal use. This product is not intended to diagnose, treat, cure, or prevent any disease.
          Results may vary. Consult a healthcare professional before use if pregnant, nursing, or on medication.
        </p>
      </div>

    </footer>
  );
}
