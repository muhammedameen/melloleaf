"use client";
import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, durationSec: number, started: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!started) return;
    let raf: number;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / (durationSec * 1000), 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(ease * target));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setVal(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target, durationSec]);
  return val;
}

const STATS = [
  { display: "1/3", label: "of your life is spent sleeping", countUp: false },
  { display: "7–9", label: "hours needed by adults every night", countUp: false },
  { display: "4–5", label: "sleep cycles per night", countUp: false },
  { display: "", label: "per complete sleep cycle", countUp: true },
];

export default function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const count90 = useCountUp(90, 1.5, started);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setStarted(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="stats-counter-grid"
      style={{
        gap: 1,
        background: "rgba(192,132,252,0.08)",
        border: "1px solid rgba(192,132,252,0.08)",
        borderRadius: 20,
        overflow: "hidden",
        marginTop: 60,
      }}
    >
      {STATS.map((stat, i) => (
        <div
          key={i}
          style={{
            background: "#0A0B1E",
            padding: "32px",
            textAlign: "center",
            opacity: started ? 1 : 0,
            transition: `opacity 0.5s ease ${i * 0.1}s`,
          }}
        >
          <div
            className="font-heading"
            style={{
              fontSize: "clamp(32px, 3.5vw, 48px)",
              fontWeight: 800,
              color: "#C084FC",
              lineHeight: 1,
            }}
          >
            {stat.countUp ? `${count90} min` : stat.display}
          </div>
          <div
            className="font-sans"
            style={{ fontSize: 13, color: "#9B8EC4", marginTop: 8, lineHeight: 1.5 }}
          >
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
