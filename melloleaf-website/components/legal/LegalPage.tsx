import LegalTOC from "./LegalTOC";
import type { ReactNode } from "react";

interface Section {
  id: string;
  number: string;
  title: string;
  content: ReactNode;
}

interface Props {
  title: string;
  lastUpdated: string;
  intro: string;
  sections: Section[];
}

// LegalPage is a server component that renders the two-column layout.
// The TOC (LegalTOC) is extracted as a client component for scroll tracking.
export default function LegalPage({ title, lastUpdated, intro, sections }: Props) {
  const tocItems = sections.map(({ id, number, title: t }) => ({ id, number, title: t }));

  return (
    <main style={{ background: "#0A0B1E", minHeight: "100vh", paddingTop: 140, paddingBottom: 100 }}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">

        {/* Hero header */}
        <div style={{ maxWidth: 800, marginBottom: 64 }}>
          <div
            className="font-sans"
            style={{ fontSize: 11, color: "#A78BFA", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16 }}
          >
            ✦ Legal
          </div>
          <h1
            className="font-heading"
            style={{ fontSize: "clamp(36px, 5vw, 48px)", fontWeight: 700, color: "#F5F3FF", lineHeight: 1.1, margin: 0 }}
          >
            {title}
          </h1>
          <div
            className="font-sans"
            style={{ fontSize: 14, color: "#5B5280", marginTop: 8 }}
          >
            Last updated: {lastUpdated}
          </div>
          <p
            className="font-sans"
            style={{ fontSize: 16, color: "#9B8EC4", marginTop: 20, lineHeight: 1.8, maxWidth: 640 }}
          >
            {intro}
          </p>
        </div>

        {/* Two-column layout */}
        <div className="legal-layout">
          {/* TOC sidebar */}
          <div className="legal-toc-col">
            <LegalTOC items={tocItems} />
          </div>

          {/* Main content */}
          <div style={{ minWidth: 0 }}>
            {sections.map((section, i) => (
              <section
                key={section.id}
                id={section.id}
                style={{
                  marginBottom: 48,
                  paddingBottom: 48,
                  borderBottom:
                    i < sections.length - 1
                      ? "1px solid rgba(192,132,252,0.06)"
                      : "none",
                }}
              >
                <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 20 }}>
                  <span
                    className="font-sans"
                    style={{
                      background: "rgba(192,132,252,0.08)",
                      border: "1px solid rgba(192,132,252,0.15)",
                      borderRadius: 8,
                      padding: "4px 10px",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#A78BFA",
                      flexShrink: 0,
                    }}
                  >
                    {section.number}
                  </span>
                  <h2
                    className="font-heading"
                    style={{ fontSize: 22, fontWeight: 600, color: "#F5F3FF", margin: 0 }}
                  >
                    {section.title}
                  </h2>
                </div>
                <div className="legal-content">{section.content}</div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
