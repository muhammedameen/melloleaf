import { compileMDX as nextCompileMDX } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/mdx-components";

export async function compileMDX(content: string) {
  return nextCompileMDX({
    source: content,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    components: mdxComponents as any,
  });
}
