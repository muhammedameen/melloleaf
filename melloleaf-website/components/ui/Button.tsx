import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline";
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex cursor-pointer items-center justify-center rounded-full px-6 py-3 font-medium transition-colors duration-200";

  const variants = {
    primary: "bg-accent text-background hover:bg-accentBright",
    ghost:
      "border border-accent/30 bg-transparent text-textPrimary hover:border-accent/70 hover:bg-accent/10",
    outline:
      "border border-accent text-accent hover:bg-accent hover:text-background",
  };

  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}
