"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Subject = "General inquiry" | "Order support" | "Science question" | "Partnership" | "Media";

interface FormState {
  subject: Subject | "";
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  subject?: string;
  submit?: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const SUBJECTS: Subject[] = [
  "General inquiry",
  "Order support",
  "Science question",
  "Partnership",
  "Media",
];

const SIDEBAR_CARDS = [
  {
    icon: <Mail size={18} color="#C084FC" strokeWidth={1.5} />,
    title: "Email us directly",
    lines: [
      { text: "hello@melloleaf.in", href: "mailto:hello@melloleaf.in", isPrimary: true },
      { text: "Usually respond within 24 hours", isPrimary: false },
    ],
  },
  {
    icon: <Phone size={18} color="#A78BFA" strokeWidth={1.5} />,
    title: "Call us",
    lines: [
      { text: "+91 95395 12022", href: "tel:+919539512022", isPrimary: true },
      { text: "Mon – Fri, 10am – 6pm IST", isPrimary: false },
    ],
  },
  {
    icon: <MapPin size={18} color="#5DCAA5" strokeWidth={1.5} />,
    title: "Our office",
    lines: [
      { text: "MelloLeaf Wellness LLP", isPrimary: true },
      { text: "HeadQ Pvt Ltd, 1302, 3rd Floor", isPrimary: false },
      { text: "Hilite Business Park, Palazhi", isPrimary: false },
      { text: "Calicut, Kerala - 673014", isPrimary: false },
    ],
  },
];


// ─── Contact Form ─────────────────────────────────────────────────────────────

function ContactForm() {
  const [form, setForm] = useState<FormState>({ subject: "", name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const messageMaxLen = 1200;

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!form.subject) e.subject = "Please choose a subject.";
    if (!form.name.trim()) e.name = "Your name is required.";
    if (!form.email.trim()) {
      e.email = "Your email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) {
      e.message = "Please write your message.";
    } else if (form.message.trim().length < 20) {
      e.message = "Message must be at least 20 characters.";
    }
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors({ submit: data.error || 'Something went wrong. Please try again.' });
        setLoading(false);
        return;
      }
      setLoading(false);
      setSuccess(true);
    } catch {
      setErrors({ submit: 'Something went wrong. Please try again.' });
      setLoading(false);
    }
  }

  function handleChange(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  if (success) {
    return (
      <div
        style={{
          background: "#111236",
          border: "1px solid rgba(93,202,165,0.2)",
          borderRadius: 20,
          padding: "64px 48px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            background: "rgba(93,202,165,0.1)",
            border: "1px solid rgba(93,202,165,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 24px",
          }}
        >
          <CheckCircle size={32} color="#5DCAA5" strokeWidth={1.5} />
        </div>
        <h3 className="font-heading" style={{ fontSize: 26, fontWeight: 600, color: "#F5F3FF", marginBottom: 12 }}>
          Message received!
        </h3>
        <p className="font-sans" style={{ fontSize: 15, color: "#9B8EC4", lineHeight: 1.7, maxWidth: 400, margin: "0 auto 32px" }}>
          Thank you for reaching out. We read every message personally and will get back to you within 24 hours.
        </p>
        <button
          onClick={() => { setSuccess(false); setForm({ subject: "", name: "", email: "", message: "" }); }}
          className="font-heading contact-reset-btn"
          style={{
            background: "transparent",
            border: "1px solid rgba(192,132,252,0.25)",
            color: "#C084FC",
            borderRadius: 999,
            padding: "12px 28px",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "#111236",
        border: "1px solid rgba(192,132,252,0.1)",
        borderRadius: 20,
        padding: "48px",
      }}
      noValidate
    >
      {/* Subject pills */}
      <div style={{ marginBottom: 32 }}>
        <label
          className="font-sans"
          style={{ fontSize: 13, color: "#9B8EC4", display: "block", marginBottom: 14, fontWeight: 500 }}
        >
          What is this about?
        </label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {SUBJECTS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleChange("subject", s)}
              className="font-sans contact-subject-pill"
              style={{
                background: form.subject === s ? "rgba(192,132,252,0.15)" : "transparent",
                border: form.subject === s ? "1px solid rgba(192,132,252,0.4)" : "1px solid rgba(192,132,252,0.15)",
                color: form.subject === s ? "#C084FC" : "#9B8EC4",
                borderRadius: 999,
                padding: "8px 18px",
                fontSize: 13,
                cursor: "pointer",
                fontWeight: form.subject === s ? 500 : 400,
                transition: "all 0.15s",
              }}
            >
              {s}
            </button>
          ))}
        </div>
        {errors.subject && (
          <p className="font-sans" style={{ fontSize: 12, color: "#F87171", marginTop: 8 }}>
            {errors.subject}
          </p>
        )}
      </div>

      {/* Name + Email row */}
      <div className="contact-name-email-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div>
          <label className="font-sans" style={{ fontSize: 13, color: "#9B8EC4", display: "block", marginBottom: 8, fontWeight: 500 }}>
            Name
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Your name"
            className="font-sans contact-input"
            style={{
              width: "100%",
              background: "rgba(255,255,255,0.03)",
              border: errors.name ? "1px solid rgba(248,113,113,0.5)" : "1px solid rgba(192,132,252,0.15)",
              borderRadius: 12,
              padding: "13px 16px",
              fontSize: 14,
              color: "#F5F3FF",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
          {errors.name && (
            <p className="font-sans" style={{ fontSize: 12, color: "#F87171", marginTop: 6 }}>{errors.name}</p>
          )}
        </div>
        <div>
          <label className="font-sans" style={{ fontSize: 13, color: "#9B8EC4", display: "block", marginBottom: 8, fontWeight: 500 }}>
            Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="you@example.com"
            className="font-sans contact-input"
            style={{
              width: "100%",
              background: "rgba(255,255,255,0.03)",
              border: errors.email ? "1px solid rgba(248,113,113,0.5)" : "1px solid rgba(192,132,252,0.15)",
              borderRadius: 12,
              padding: "13px 16px",
              fontSize: 14,
              color: "#F5F3FF",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
          {errors.email && (
            <p className="font-sans" style={{ fontSize: 12, color: "#F87171", marginTop: 6 }}>{errors.email}</p>
          )}
        </div>
      </div>

      {/* Message */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <label className="font-sans" style={{ fontSize: 13, color: "#9B8EC4", fontWeight: 500 }}>
            Message
          </label>
          <span
            className="font-sans"
            style={{ fontSize: 12, color: form.message.length > messageMaxLen * 0.9 ? "#F87171" : "#5B5280" }}
          >
            {form.message.length} / {messageMaxLen}
          </span>
        </div>
        <textarea
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value.slice(0, messageMaxLen))}
          placeholder="Tell us what's on your mind..."
          rows={6}
          className="font-sans contact-input"
          style={{
            width: "100%",
            background: "rgba(255,255,255,0.03)",
            border: errors.message ? "1px solid rgba(248,113,113,0.5)" : "1px solid rgba(192,132,252,0.15)",
            borderRadius: 12,
            padding: "13px 16px",
            fontSize: 14,
            color: "#F5F3FF",
            outline: "none",
            resize: "vertical",
            fontFamily: "inherit",
            lineHeight: 1.7,
            boxSizing: "border-box",
          }}
        />
        {errors.message && (
          <p className="font-sans" style={{ fontSize: 12, color: "#F87171", marginTop: 6 }}>{errors.message}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="font-heading contact-submit-btn"
        style={{
          background: loading ? "rgba(192,132,252,0.5)" : "#C084FC",
          color: "#0A0B1E",
          borderRadius: 999,
          padding: "14px 32px",
          fontSize: 15,
          fontWeight: 600,
          cursor: loading ? "not-allowed" : "pointer",
          display: "flex",
          alignItems: "center",
          gap: 10,
          border: "none",
          transition: "background 0.2s",
        }}
      >
        {loading ? (
          <>
            <span
              style={{
                width: 16,
                height: 16,
                border: "2px solid rgba(10,11,30,0.3)",
                borderTopColor: "#0A0B1E",
                borderRadius: "50%",
                display: "inline-block",
                animation: "contact-spin 0.7s linear infinite",
              }}
            />
            Sending…
          </>
        ) : (
          <>
            <Send size={16} />
            Send message
          </>
        )}
      </button>
      {errors.submit && (
        <div style={{ background: 'rgba(255,100,100,0.08)', border: '1px solid rgba(255,100,100,0.2)', borderRadius: 10, padding: '12px 16px', marginTop: 12, fontFamily: 'Inter,sans-serif', fontSize: 13, color: 'rgba(255,130,130,0.9)' }}>
          {errors.submit}
        </div>
      )}
    </form>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

function ContactSidebar() {
  return (
    <aside className="contact-sidebar">
      {/* Contact cards */}
      {SIDEBAR_CARDS.map((card) => (
        <div
          key={card.title}
          style={{
            background: "#111236",
            border: "1px solid rgba(192,132,252,0.1)",
            borderRadius: 16,
            padding: "24px",
            marginBottom: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: "rgba(192,132,252,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {card.icon}
            </div>
            <span className="font-heading" style={{ fontSize: 15, fontWeight: 600, color: "#F5F3FF" }}>
              {card.title}
            </span>
          </div>
          {card.lines.map((line, i) =>
            "href" in line && line.href ? (
              <a
                key={i}
                href={line.href}
                className="font-sans"
                style={{
                  display: "block",
                  fontSize: 14,
                  color: line.isPrimary ? "#C084FC" : "#5B5280",
                  textDecoration: "none",
                  lineHeight: 1.7,
                }}
              >
                {line.text}
              </a>
            ) : (
              <p
                key={i}
                className="font-sans"
                style={{
                  margin: 0,
                  fontSize: card.title === "Our office" && !line.isPrimary ? 13 : 14,
                  color: line.isPrimary ? "#9B8EC4" : "#5B5280",
                  lineHeight: 1.7,
                }}
              >
                {line.text}
              </p>
            )
          )}
          {card.title === "Our office" && (
            <a
              href="https://maps.app.goo.gl/cstiboMLunujxKny9"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans"
              style={{ fontSize: 12, color: "#A78BFA", textDecoration: "none", display: "inline-block", marginTop: 8 }}
            >
              Get directions →
            </a>
          )}
        </div>
      ))}

      {/* Contact photo */}
      <div
        style={{
          borderRadius: 16,
          overflow: "hidden",
          marginBottom: 16,
          position: "relative",
          height: 200,
        }}
      >
        <Image
          src="/images/contact.jpeg"
          alt="MelloLeaf - we're here to help"
          fill
          sizes="(max-width: 1024px) 100vw, 380px"
          style={{ objectFit: "cover", objectPosition: "center", filter: "brightness(0.75) saturate(0.85)" }}
        />
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(10,11,30,0.1) 0%, rgba(10,11,30,0.55) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 18,
            left: 20,
            fontFamily: "Inter,sans-serif",
            fontSize: 13,
            fontWeight: 500,
            color: "#F5F3FF",
          }}
        >
          We&apos;re here to help 🌿
        </div>
      </div>

      {/* FAQ shortcut */}
      <Link
        href="/faq"
        className="contact-faq-card"
        style={{
          background: "rgba(167,139,250,0.05)",
          border: "1px solid rgba(167,139,250,0.12)",
          borderRadius: 16,
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          textDecoration: "none",
          transition: "border-color 0.2s",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <MessageSquare size={16} color="#A78BFA" strokeWidth={1.5} />
          <span className="font-sans" style={{ fontSize: 14, color: "#9B8EC4" }}>
            Check our FAQ first
          </span>
        </div>
        <ArrowRight size={14} color="#A78BFA" />
      </Link>
    </aside>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <main style={{ background: "#0A0B1E", minHeight: "100vh" }}>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        style={{
          background: "linear-gradient(180deg, #0D0E26 0%, #0A0B1E 100%)",
          padding: "100px 0 64px",
          borderBottom: "1px solid rgba(192,132,252,0.06)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -100,
            left: "50%",
            transform: "translateX(-50%)",
            width: 600,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(192,132,252,0.07) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div className="max-w-[1200px] mx-auto px-6 md:px-12" style={{ position: "relative", zIndex: 1 }}>
          {/* Response time badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(93,202,165,0.08)",
              border: "1px solid rgba(93,202,165,0.2)",
              borderRadius: 999,
              padding: "8px 16px",
              marginBottom: 28,
            }}
          >
            {/* Green pulse dot */}
            <span style={{ position: "relative", display: "inline-flex", width: 8, height: 8 }}>
              <span
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  background: "#5DCAA5",
                  opacity: 0.7,
                  animation: "contact-pulse 2s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  position: "relative",
                  display: "inline-block",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#5DCAA5",
                }}
              />
            </span>
            <span className="font-sans" style={{ fontSize: 13, color: "#5DCAA5", fontWeight: 500 }}>
              We respond within 24 hours
            </span>
          </div>

          <h1
            className="font-heading"
            style={{
              fontWeight: 700,
              fontSize: "clamp(36px, 5vw, 60px)",
              color: "#F5F3FF",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: 20,
            }}
          >
            Get in touch.
          </h1>
          <p
            className="font-sans"
            style={{ fontSize: 17, color: "#9B8EC4", maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}
          >
            Questions about Melly, your order, or the science behind our ingredients - we read and
            reply to every message.
          </p>
        </div>
      </section>

      {/* ── FORM + SIDEBAR ─────────────────────────────────────────────────── */}
      <section style={{ padding: "80px 0 120px" }}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="contact-layout">
            {/* Form column */}
            <div>
              <div
                className="font-sans"
                style={{ fontSize: 11, color: "#A78BFA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 12 }}
              >
                ✦ Send a message
              </div>
              <h2
                className="font-heading"
                style={{ fontSize: 28, fontWeight: 600, color: "#F5F3FF", marginBottom: 32 }}
              >
                How can we help?
              </h2>
              <ContactForm />
            </div>

            {/* Sidebar */}
            <ContactSidebar />
          </div>
        </div>
      </section>
    </main>
  );
}
