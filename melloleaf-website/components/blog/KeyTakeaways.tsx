import { Lightbulb, CheckCircle2 } from "lucide-react";

interface KeyTakeawaysProps {
  items: string[];
}

export default function KeyTakeaways({ items }: KeyTakeawaysProps) {
  return (
    <div
      style={{
        background: "rgba(192,132,252,0.06)",
        border: "1px solid rgba(192,132,252,0.15)",
        borderRadius: 16,
        padding: 24,
        margin: "32px 0",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 16,
          background: "rgba(192,132,252,0.1)",
          borderRadius: 10,
          width: "fit-content",
          padding: "8px 12px",
        }}
      >
        <Lightbulb size={15} color="#C084FC" strokeWidth={1.8} />
        <span
          className="font-heading"
          style={{ fontSize: 14, fontWeight: 600, color: "#F5F3FF" }}
        >
          Key Takeaways
        </span>
      </div>

      {/* Items */}
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {items.map((item, idx) => (
          <li
            key={idx}
            style={{
              display: "flex",
              gap: 10,
              marginBottom: idx < items.length - 1 ? 10 : 0,
              alignItems: "flex-start",
            }}
          >
            <CheckCircle2
              size={14}
              color="#C084FC"
              strokeWidth={1.8}
              style={{ flexShrink: 0, marginTop: 2 }}
            />
            <span
              className="font-sans"
              style={{ fontSize: 14, color: "#9B8EC4", lineHeight: 1.6 }}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
