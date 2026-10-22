import { BookOpen } from "lucide-react";

interface NSFCitationProps {
  source: string;
  url: string;
}

export default function NSFCitation({ source, url }: NSFCitationProps) {
  return (
    <div
      style={{
        background: "#111236",
        border: "1px solid rgba(192,132,252,0.1)",
        borderLeft: "3px solid #A78BFA",
        borderRadius: "0 12px 12px 0",
        padding: "16px 20px",
        display: "flex",
        gap: 12,
        marginTop: 48,
        alignItems: "flex-start",
      }}
    >
      <BookOpen
        size={16}
        color="#A78BFA"
        strokeWidth={1.8}
        style={{ flexShrink: 0, marginTop: 2 }}
      />
      <div>
        <span
          className="font-sans"
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: "#5B5280",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            marginRight: 6,
          }}
        >
          Source:
        </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans source-link"
          style={{
            fontSize: 13,
            color: "#A78BFA",
            textDecoration: "none",
            borderBottom: "1px solid rgba(167,139,250,0.3)",
            transition: "all 0.2s ease",
          }}
        >
          {source}
        </a>
      </div>
    </div>
  );
}
