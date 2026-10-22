import Link from "next/link";
import { Clock, ArrowRight, Moon, Sparkles, Leaf, Brain, Zap, Apple, BookOpen } from "lucide-react";
import type { BlogPost } from "@/lib/blog";
import { CATEGORY_GRADIENTS, CATEGORY_ICONS, DEFAULT_GRADIENT, DEFAULT_ICON } from "@/lib/blog-config";

function CategoryIcon({ name, size, color }: { name: string; size: number; color: string }) {
  const props = { size, color, strokeWidth: 1.5 };
  const map: Record<string, React.ReactElement> = {
    Moon: <Moon {...props} />,
    Sparkles: <Sparkles {...props} />,
    Leaf: <Leaf {...props} />,
    Brain: <Brain {...props} />,
    Zap: <Zap {...props} />,
    Apple: <Apple {...props} />,
    BookOpen: <BookOpen {...props} />,
  };
  return map[name] ?? <BookOpen {...props} />;
}

export default function ArticleCard({ post }: { post: BlogPost }) {
  const gradient = CATEGORY_GRADIENTS[post.category] ?? DEFAULT_GRADIENT;
  const iconName = CATEGORY_ICONS[post.category] ?? DEFAULT_ICON;

  return (
    <Link href={`/blog/${post.slug}`} style={{ textDecoration: "none", display: "block", height: "100%" }}>
      <article className="blog-article-card" style={{
        background: "#111236",
        border: "1px solid rgba(192,132,252,0.08)",
        borderRadius: 20,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        transition: "all 0.3s ease",
        cursor: "pointer",
      }}>
        {/* Image area */}
        <div style={{ height: 200, position: "relative", overflow: "hidden", background: gradient }}>
          {/* Decorative icon */}
          <div style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: 0.15,
          }}>
            <CategoryIcon name={iconName} size={60} color="rgba(192,132,252,1)" />
          </div>

          {/* Category badge */}
          <div style={{
            position: "absolute",
            top: 16,
            left: 16,
            background: "rgba(192,132,252,0.15)",
            border: "1px solid rgba(192,132,252,0.3)",
            color: "#C084FC",
            borderRadius: 999,
            fontSize: 10,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            padding: "4px 10px",
          }} className="font-sans">
            {post.category}
          </div>

          {/* Reading time */}
          <div style={{
            position: "absolute",
            bottom: 12,
            right: 16,
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}>
            <Clock size={10} color="#9B8EC4" strokeWidth={1.8} />
            <span className="font-sans" style={{ fontSize: 11, color: "#9B8EC4" }}>
              {post.readingTime}
            </span>
          </div>
        </div>

        {/* Card content */}
        <div style={{ padding: 22, flex: 1, display: "flex", flexDirection: "column" }}>
          {/* Tags */}
          {post.tags.length > 0 && (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
              {post.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="font-sans" style={{
                  background: "rgba(192,132,252,0.06)",
                  border: "1px solid rgba(192,132,252,0.1)",
                  color: "#7C6FA0",
                  borderRadius: 999,
                  fontSize: 10,
                  fontWeight: 500,
                  padding: "3px 10px",
                }}>
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h3 className="font-heading" style={{
            fontWeight: 600,
            fontSize: 18,
            color: "#F5F3FF",
            lineHeight: 1.35,
            marginBottom: 10,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical" as const,
            overflow: "hidden",
          }}>
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="font-sans" style={{
            fontSize: 13,
            color: "#9B8EC4",
            lineHeight: 1.7,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical" as const,
            overflow: "hidden",
            flex: 1,
          }}>
            {post.description}
          </p>

          {/* Footer */}
          <div style={{
            marginTop: "auto",
            paddingTop: 16,
            borderTop: "1px solid rgba(192,132,252,0.06)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
            <span className="font-sans" style={{ fontSize: 11, color: "#5B5280" }}>
              {new Date(post.date + "T00:00:00Z").toLocaleDateString("en-GB", {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </span>
            <ArrowRight
              size={16}
              color="#A78BFA"
              className="blog-arrow"
              strokeWidth={1.8}
            />
          </div>
        </div>
      </article>
    </Link>
  );
}
