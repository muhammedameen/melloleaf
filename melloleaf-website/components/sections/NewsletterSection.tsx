"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Check, Lock, CheckCircle2 } from "lucide-react";

const pills = ["Weekly tips", "No spam", "Free forever"];

export default function NewsletterSection() {
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubscribe() {
    if (!email) return;
    setIsSubmitting(true);
    setError("");
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Something went wrong. Please try again.');
        setIsSubmitting(false);
        return;
      }
      setSubscribed(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      className="relative w-full"
      style={{
        backgroundColor: "#0A0B1E",
        borderTop: "1px solid rgba(192,132,252,0.06)",
        paddingTop:  "clamp(72px, 8vw, 100px)",
        paddingBottom: "clamp(72px, 8vw, 100px)",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[28px]"
          style={{
            background: "#111236",
            border: "1px solid rgba(192,132,252,0.12)",
          }}
        >
          {/* Decorative glows */}
          <div aria-hidden className="absolute pointer-events-none" style={{ top: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(192,132,252,0.1) 0%, transparent 70%)" }} />
          <div aria-hidden className="absolute pointer-events-none" style={{ bottom: -60, left: -40, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(167,139,250,0.07) 0%, transparent 70%)" }} />

          <div
            className="relative z-10 grid grid-cols-1 md:grid-cols-2 items-center"
            style={{ padding: "clamp(36px, 5vw, 56px) clamp(28px, 5vw, 64px)", gap: "clamp(36px, 4vw, 48px)" }}
          >
            {/* LEFT - copy */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div className="flex items-center" style={{ gap: 8, marginBottom: 16 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#C084FC", boxShadow: "0 0 8px rgba(192,132,252,0.6)", flexShrink: 0 }} />
                <span className="font-sans uppercase tracking-[0.1em]" style={{ fontSize: 11, fontWeight: 500, color: "#A78BFA" }}>Sleep tips, weekly</span>
              </div>

              <p className="font-heading text-textPrimary" style={{ fontWeight: 700, fontSize: "clamp(26px, 2.5vw, 32px)", lineHeight: 1.2, marginBottom: 12 }}>
                Get better sleep<br />
                <span style={{ color: "#C084FC" }}>in your inbox.</span>
              </p>

              <p className="font-sans text-textSecondary" style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 320 }}>
                Science-backed sleep tips, ingredient guides, and wellness insights - delivered every week. No spam, ever.
              </p>

              <div className="flex flex-wrap" style={{ gap: 8, marginTop: 20 }}>
                {pills.map((pill) => (
                  <span key={pill} className="flex items-center font-sans" style={{ gap: 5, background: "rgba(192,132,252,0.06)", border: "1px solid rgba(192,132,252,0.12)", borderRadius: 999, padding: "4px 12px", fontSize: 11, fontWeight: 500, color: "#7C6FA0" }}>
                    <Check size={10} style={{ color: "#A78BFA", flexShrink: 0 }} />
                    {pill}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* RIGHT - input card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <div className="rounded-[20px]" style={{ background: "rgba(10,11,30,0.6)", border: "1px solid rgba(192,132,252,0.1)", padding: 32 }}>
                {subscribed ? (
                  <div style={{ textAlign: 'center', padding: '16px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
                      <CheckCircle2 size={40} color="#5DCAA5" />
                    </div>
                    <p className="font-heading" style={{ fontWeight: 600, fontSize: 18, color: '#F5F3FF', marginBottom: 8 }}>
                      You are subscribed!
                    </p>
                    <p className="font-sans" style={{ fontSize: 13, color: '#9B8EC4', lineHeight: 1.6 }}>
                      Your first sleep tip arrives next week. Sleep well.
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="font-heading text-textPrimary" style={{ fontWeight: 600, fontSize: 16, marginBottom: 6 }}>
                      Join 1,000+ better sleepers
                    </p>
                    <p className="font-sans" style={{ fontSize: 13, color: "#5B5280", marginBottom: 24 }}>
                      Your first sleep tip arrives tomorrow.
                    </p>

                    <input
                      type="text"
                      placeholder="Your first name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="newsletter-input font-sans w-full"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(192,132,252,0.12)", borderRadius: 12, padding: "14px 18px", fontSize: 14, color: "#F5F3FF", outline: "none", transition: "all 0.2s ease", marginBottom: 10, display: "block" }}
                    />

                    <input
                      id="newsletter-email"
                      type="email"
                      autoComplete="email"
                      aria-label="Email address for newsletter"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="newsletter-input font-sans w-full"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(192,132,252,0.12)", borderRadius: 12, padding: "14px 18px", fontSize: 14, color: "#F5F3FF", outline: "none", transition: "all 0.2s ease", marginBottom: 14, display: "block" }}
                    />

                    <button
                      type="button"
                      onClick={handleSubscribe}
                      disabled={isSubmitting}
                      aria-label="Subscribe to newsletter"
                      className="font-heading subscribe-btn w-full"
                      style={{ background: isSubmitting ? "rgba(192,132,252,0.5)" : "linear-gradient(135deg, #C084FC 0%, #A78BFA 100%)", color: "#0A0B1E", fontWeight: 700, fontSize: 15, borderRadius: 12, padding: "15px 24px", border: "none", cursor: isSubmitting ? "not-allowed" : "pointer", width: "100%", transition: "all 0.25s ease" }}
                    >
                      {isSubmitting ? "Subscribing…" : "Send me sleep tips →"}
                    </button>

                    {error && (
                      <p style={{ fontFamily: 'Inter,sans-serif', fontSize: 12, color: 'rgba(255,130,130,0.9)', marginTop: 10, marginBottom: 0 }}>
                        {error}
                      </p>
                    )}

                    <div className="flex items-center justify-center font-sans" style={{ gap: 5, marginTop: 12 }}>
                      <Lock size={11} style={{ color: "#3D3A52", flexShrink: 0 }} />
                      <span style={{ fontSize: 11, color: "#3D3A52" }}>We respect your privacy. Unsubscribe anytime.</span>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
