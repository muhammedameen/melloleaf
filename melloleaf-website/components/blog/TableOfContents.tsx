"use client";

import { useState, useEffect } from "react";

interface Heading {
  id: string;
  text: string;
}

export default function TableOfContents({ headings }: { headings: Heading[] }) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );

    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <div
      style={{
        background: "#111236",
        border: "1px solid rgba(192,132,252,0.1)",
        borderRadius: 16,
        padding: 24,
        marginBottom: 20,
      }}
    >
      <p
        className="font-heading"
        style={{ fontSize: 14, fontWeight: 600, color: "#F5F3FF", marginBottom: 16 }}
      >
        In this article
      </p>
      <nav>
        {headings.map(({ id, text }) => {
          const isActive = activeId === id;
          return (
            <button
              key={id}
              onClick={() => {
                const el = document.getElementById(id);
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="font-sans"
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                background: "transparent",
                border: "none",
                borderLeft: `2px solid ${isActive ? "#C084FC" : "transparent"}`,
                paddingLeft: 12,
                paddingTop: 6,
                paddingBottom: 6,
                cursor: "pointer",
                fontSize: 13,
                color: isActive ? "#C084FC" : "#5B5280",
                lineHeight: 1.5,
                transition: "all 0.2s ease",
                borderRadius: 0,
              }}
            >
              {text}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
