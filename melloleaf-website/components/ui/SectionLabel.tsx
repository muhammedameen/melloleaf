import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-block text-[11px] font-medium uppercase tracking-[0.12em] text-lavender",
        className
      )}
    >
      {children}
    </span>
  );
}
