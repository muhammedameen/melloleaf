import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us | MelloLeaf Wellness",
  description:
    "Get in touch with MelloLeaf Wellness. Questions about Melly, your order, or the science behind our ingredients - we read and reply to every message within 24 hours.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
