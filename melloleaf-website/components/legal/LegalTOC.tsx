"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TOCItem {
  id: string;
  number: string;
  title: string;
}

interface Props {
  items: TOCItem[];
}

export default function LegalTOC({ items }: Props) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(id);
        },
        { rootMargin: "-20% 0px -70% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [items]);

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      style={{
        background: "#111236",
        border: "1px solid rgba(192,132,252,0.1)",
        borderRadius: 16,
        padding: "20px",
        position: "sticky",
        top: 100,
        alignSelf: "flex-start",
      }}
    >
      <div
        className="font-heading"
        style={{ fontSize: 13, fontWeight: 600, color: "#F5F3FF", marginBottom: 12 }}
      >
        Contents
      </div>
      <nav>
        {items.map(({ id, number, title }) => {
          const isActive = activeId === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              className="font-sans legal-toc-link"
              style={{
                display: "block",
                fontSize: 13,
                color: isActive ? "#A78BFA" : "#5B5280",
                padding: "6px 0 6px 12px",
                borderLeft: isActive
                  ? "2px solid #A78BFA"
                  : "2px solid transparent",
                textDecoration: "none",
                transition: "all 0.15s",
                lineHeight: 1.4,
              }}
            >
              <span style={{ color: isActive ? "#A78BFA" : "#3D3A52", marginRight: 6, fontSize: 11 }}>
                {number}
              </span>
              {title}
            </a>
          );
        })}
      </nav>
    </motion.aside>
  );
}
