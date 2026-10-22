import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use | MelloLeaf Wellness",
  description:
    "Terms and conditions for using the MelloLeaf Wellness website and purchasing Melly products.",
};

function Para({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-sans" style={{ fontSize: 15, color: "#9B8EC4", lineHeight: 1.85, marginBottom: 16 }}>
      {children}
    </p>
  );
}

function Ul({ items }: { items: string[] }) {
  return (
    <ul style={{ margin: "0 0 16px", padding: 0, listStyle: "none" }}>
      {items.map((item) => (
        <li
          key={item}
          className="font-sans"
          style={{
            position: "relative",
            paddingLeft: 20,
            fontSize: 14,
            color: "#9B8EC4",
            lineHeight: 1.75,
            marginBottom: 8,
          }}
        >
          <span style={{ position: "absolute", left: 0, color: "#C084FC" }}>•</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function ContactCard() {
  return (
    <div
      style={{
        background: "#111236",
        border: "1px solid rgba(192,132,252,0.1)",
        borderRadius: 16,
        padding: 24,
        marginTop: 16,
      }}
    >
      <div className="font-heading" style={{ fontSize: 15, fontWeight: 600, color: "#F5F3FF", marginBottom: 8 }}>
        MelloLeaf Wellness LLP
      </div>
      <div className="font-sans" style={{ fontSize: 14, color: "#9B8EC4", lineHeight: 1.8 }}>
        HeadQ Pvt Ltd, 1302, 3rd Floor<br />
        Hilite Business Park, Palazhi<br />
        Calicut, Kerala - 673014
      </div>
      <a
        href="mailto:hello@melloleaf.in"
        className="font-sans"
        style={{ fontSize: 14, color: "#C084FC", textDecoration: "none", display: "inline-block", marginTop: 8 }}
      >
        hello@melloleaf.in
      </a>
    </div>
  );
}

const sections = [
  {
    id: "acceptance",
    number: "01",
    title: "Acceptance of Terms",
    content: (
      <Para>
        By accessing and using the MelloLeaf Wellness website (melloleaf.in) you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our site.
      </Para>
    ),
  },
  {
    id: "products",
    number: "02",
    title: "Products and Information",
    content: (
      <>
        <Para>
          The information on this website is provided for general informational purposes only. It is not intended to be medical advice.
        </Para>
        <Para>
          Our products are food supplements and are not intended to diagnose, treat, cure, or prevent any disease.
        </Para>
        <Para>
          Always consult a qualified healthcare professional before using any supplement, particularly if you are pregnant, nursing, have a medical condition, or are taking medications.
        </Para>
        <Para>
          Results may vary between individuals. Testimonials and reviews reflect individual experiences and do not guarantee similar outcomes.
        </Para>
      </>
    ),
  },
  {
    id: "purchases",
    number: "03",
    title: "Purchases and Payments",
    content: (
      <>
        <Para>When Melly becomes available for purchase:</Para>
        <Ul items={[
          "All prices are in Indian Rupees (₹) and are inclusive of applicable taxes",
          "We reserve the right to modify pricing at any time",
          "Payment is processed through secure third-party payment providers",
          "We reserve the right to refuse or cancel any order",
        ]} />
      </>
    ),
  },
  {
    id: "returns",
    number: "04",
    title: "Returns and Refunds",
    content: (
      <>
        <Para>We want you to be completely satisfied with Melly. Our return policy:</Para>
        <Ul items={[
          "Returns accepted within 30 days of purchase for unopened products",
          "Contact hello@melloleaf.in to initiate a return",
          "Refunds processed within 7–10 business days",
          "Shipping costs for returns are borne by the customer unless the product is defective",
        ]} />
      </>
    ),
  },
  {
    id: "intellectual-property",
    number: "05",
    title: "Intellectual Property",
    content: (
      <>
        <Para>
          All content on this website including but not limited to text, graphics, logos, images, and software is the property of MelloLeaf Wellness LLP and is protected by applicable intellectual property laws.
        </Para>
        <Para>
          You may not reproduce, distribute, or create derivative works from our content without explicit written permission.
        </Para>
      </>
    ),
  },
  {
    id: "disclaimers",
    number: "06",
    title: "Disclaimers",
    content: (
      <>
        <Para>The website is provided on an &ldquo;as is&rdquo; basis without warranties of any kind. We do not warrant that:</Para>
        <Ul items={[
          "The website will be uninterrupted or error-free",
          "Any information on the website is complete or accurate",
          "The website is free from viruses or other harmful components",
        ]} />
      </>
    ),
  },
  {
    id: "limitation",
    number: "07",
    title: "Limitation of Liability",
    content: (
      <Para>
        To the fullest extent permitted by applicable law, MelloLeaf Wellness LLP shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of this website or our products.
      </Para>
    ),
  },
  {
    id: "governing-law",
    number: "08",
    title: "Governing Law",
    content: (
      <Para>
        These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of Kozhikode, Kerala, India.
      </Para>
    ),
  },
  {
    id: "contact-terms",
    number: "09",
    title: "Contact",
    content: (
      <>
        <Para>
          For questions about these terms contact us at{" "}
          <a href="mailto:hello@melloleaf.in" style={{ color: "#C084FC", textDecoration: "none" }}>
            hello@melloleaf.in
          </a>
        </Para>
        <ContactCard />
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      lastUpdated="March 2025"
      intro="Please read these terms carefully before using our website or purchasing our products. By accessing this website you agree to these terms."
      sections={sections}
    />
  );
}
