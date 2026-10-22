import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[rgba(192,132,252,0.15)] bg-surface2 px-2.5 py-0.5 text-xs font-medium text-textSecondary",
        className
      )}
    >
      {children}
    </span>
  );
}
