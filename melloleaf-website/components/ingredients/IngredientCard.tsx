"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronDown } from "lucide-react";
import Image from "next/image";

interface IngredientCardData {
  number: string;
  name: string;
  scientific: string;
  dose: string;
  color: string;
  icon: React.ReactNode;
  image?: string;
  whatItIs: string;
  howItWorks: string;
  sleepBenefit: string;
  theScience: string;
  whyThisDose: string;
  references: string[];
}

interface Props {
  ingredient: IngredientCardData;
  index: number;
}

export type { IngredientCardData };

export default function IngredientCard({ ingredient: ing, index }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      style={{
        background: "#111236",
        border: "1px solid rgba(192,132,252,0.1)",
        borderRadius: 28,
        overflow: "hidden",
        transition: "box-shadow 0.3s ease",
      }}
    >
      {/* Top band */}
      <div className="ingredient-card-top">
        {/* Icon */}
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 20,
            background: `${ing.color}26`,
            border: `1px solid ${ing.color}4D`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {ing.image && (
            <Image
              src={ing.image}
              alt=""
              fill
              sizes="80px"
              style={{ objectFit: "cover", filter: "saturate(0.65) brightness(0.42)" }}
            />
          )}
          <div style={{ position: "relative", zIndex: 1 }}>{ing.icon}</div>
        </div>

        {/* Name block */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            className="font-sans"
            style={{
              fontSize: 11,
              color: "#5B5280",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              fontWeight: 500,
            }}
          >
            Ingredient {ing.number}
          </div>
          <div
            className="font-heading"
            style={{ fontSize: 28, fontWeight: 700, color: "#F5F3FF", marginTop: 4, lineHeight: 1.1 }}
          >
            {ing.name}
          </div>
          <div
            className="font-sans"
            style={{ fontSize: 13, color: "#5B5280", fontStyle: "italic", marginTop: 3 }}
          >
            {ing.scientific}
          </div>
        </div>

        {/* Dose badge */}
        <div
          style={{
            background: `${ing.color}1A`,
            border: `1px solid ${ing.color}40`,
            borderRadius: 16,
            padding: "12px 20px",
            textAlign: "center",
            flexShrink: 0,
          }}
        >
          <div
            className="font-heading"
            style={{ fontSize: 28, fontWeight: 800, color: ing.color, lineHeight: 1 }}
          >
            {ing.dose}
          </div>
          <div className="font-sans" style={{ fontSize: 11, color: "#5B5280", marginTop: 3 }}>
            per gummy
          </div>
        </div>
      </div>

      {/* Content grid */}
      <div className="ingredient-card-content">
        {/* Left panel */}
        <div
          style={{
            padding: "32px 36px",
            borderRight: "1px solid rgba(192,132,252,0.06)",
          }}
        >
          <div
            className="font-sans"
            style={{ fontSize: 11, color: "#5B5280", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600, marginBottom: 10 }}
          >
            What it is
          </div>
          <p className="font-sans" style={{ fontSize: 14, color: "#9B8EC4", lineHeight: 1.8, margin: 0 }}>
            {ing.whatItIs}
          </p>

          <div style={{ height: 1, background: "rgba(192,132,252,0.06)", margin: "20px 0" }} />

          <div
            className="font-sans"
            style={{ fontSize: 11, color: "#5B5280", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600, marginBottom: 10 }}
          >
            How it works
          </div>
          <p className="font-sans" style={{ fontSize: 14, color: "#9B8EC4", lineHeight: 1.8, margin: 0 }}>
            {ing.howItWorks}
          </p>

          {/* Sleep benefit pill */}
          <div
            style={{
              marginTop: 20,
              background: `${ing.color}14`,
              border: `1px solid ${ing.color}26`,
              borderRadius: 12,
              padding: "12px 16px",
              display: "flex",
              gap: 10,
              alignItems: "flex-start",
            }}
          >
            <CheckCircle2 size={15} color={ing.color} strokeWidth={1.8} style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
              <span className="font-sans" style={{ fontSize: 12, fontWeight: 600, color: "#F5F3FF" }}>
                Primary sleep benefit:{" "}
              </span>
              <span className="font-sans" style={{ fontSize: 13, color: "#9B8EC4" }}>
                {ing.sleepBenefit}
              </span>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div style={{ padding: "32px 36px" }}>
          <div
            className="font-sans"
            style={{ fontSize: 11, color: "#5B5280", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600, marginBottom: 10 }}
          >
            The science
          </div>
          <p className="font-sans" style={{ fontSize: 14, color: "#9B8EC4", lineHeight: 1.8, margin: 0 }}>
            {ing.theScience}
          </p>

          <div style={{ height: 1, background: "rgba(192,132,252,0.06)", margin: "20px 0" }} />

          <div
            className="font-sans"
            style={{ fontSize: 11, color: "#5B5280", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600, marginBottom: 10 }}
          >
            Why this specific dose
          </div>
          <p className="font-sans" style={{ fontSize: 14, color: "#9B8EC4", lineHeight: 1.8, margin: 0 }}>
            {ing.whyThisDose}
          </p>

          {/* Expandable references */}
          <button
            onClick={() => setExpanded((p) => !p)}
            className="font-sans"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginTop: 20,
              fontSize: 13,
              color: "#A78BFA",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: 0,
              fontFamily: "inherit",
            }}
          >
            <ChevronDown
              size={14}
              style={{ transition: "transform 0.25s", transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}
            />
            {expanded ? "Hide clinical references" : "View clinical references +"}
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                key="refs"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ overflow: "hidden" }}
              >
                <div style={{ paddingTop: 12 }}>
                  {ing.references.map((ref, i) => (
                    <div
                      key={i}
                      className="font-sans"
                      style={{
                        background: "rgba(192,132,252,0.04)",
                        borderRadius: 10,
                        padding: 12,
                        marginBottom: 8,
                        fontSize: 12,
                        color: "#5B5280",
                        lineHeight: 1.6,
                      }}
                    >
                      {ref}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
