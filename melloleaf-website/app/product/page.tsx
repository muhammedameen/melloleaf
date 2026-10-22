import type { Metadata } from "next";
import ProductPageClient from "@/components/product/ProductPageClient";

export const metadata: Metadata = {
  title: "Melly Natural Sleep Gummies | MelloLeaf Wellness",
  description:
    "Melly - natural, non-habit forming sleep gummies with melatonin, ashwagandha, chamomile and vitamin B6. Fall asleep faster, sleep deeper, wake up refreshed. Free shipping above ₹499.",
};

export default function ProductPage() {
  return <ProductPageClient />;
}
