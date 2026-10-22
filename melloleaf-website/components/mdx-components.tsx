import type { MDXComponents } from "mdx/types";
import KeyTakeaways from "@/components/blog/KeyTakeaways";
import NSFCitation from "@/components/blog/NSFCitation";
import { generateHeadingId } from "@/lib/blog";

function CustomH2({ children }: { children?: React.ReactNode }) {
  const id = generateHeadingId(String(children ?? ""));
  return <h2 id={id}>{children}</h2>;
}

function CustomH3({ children }: { children?: React.ReactNode }) {
  const id = generateHeadingId(String(children ?? ""));
  return <h3 id={id}>{children}</h3>;
}

function CustomA({
  href,
  children,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const isExternal = href?.startsWith("http");
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      {...props}
    >
      {children}
    </a>
  );
}

export const mdxComponents: MDXComponents = {
  h2: CustomH2,
  h3: CustomH3,
  a: CustomA,
  KeyTakeaways,
  NSFCitation,
};
