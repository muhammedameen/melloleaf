"use client";
import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  from?: "bottom" | "left" | "right";
  duration?: number;
}

export default function AnimatedDiv({
  children,
  delay = 0,
  className,
  style,
  from = "bottom",
  duration = 0.6,
}: Props) {
  const initial =
    from === "left"
      ? { opacity: 0, x: -40 }
      : from === "right"
      ? { opacity: 0, x: 40 }
      : { opacity: 0, y: 40 };

  const whileInView =
    from === "left" || from === "right"
      ? { opacity: 1, x: 0 }
      : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      viewport={{ once: true }}
      transition={{ duration, delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
