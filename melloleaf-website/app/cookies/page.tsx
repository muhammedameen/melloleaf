import Link from "next/link";

export default function CookiesPage() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ backgroundColor: "#0A0B1E" }}
    >
      <span
        className="font-sans uppercase tracking-[0.12em] mb-6"
        style={{ fontSize: 11, color: "#A78BFA" }}
      >
        ✦ Legal
      </span>
      <h1
        className="font-heading"
        style={{ fontWeight: 600, fontSize: "clamp(36px, 5vw, 48px)", color: "#F5F3FF", lineHeight: 1.15 }}
      >
        Cookie Policy
      </h1>
      <p className="font-sans mt-4" style={{ fontSize: 16, color: "#9B8EC4" }}>
        Coming soon - our cookie policy will be published here.
      </p>
      <Link
        href="/"
        className="font-heading mt-8 inline-block"
        style={{
          color: "#A78BFA",
          fontSize: 15,
          fontWeight: 500,
          textDecoration: "none",
          borderBottom: "1px solid rgba(167,139,250,0.3)",
          paddingBottom: 2,
        }}
      >
        ← Back to Home
      </Link>
    </main>
  );
}
