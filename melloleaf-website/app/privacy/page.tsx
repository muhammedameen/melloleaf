import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | MelloLeaf Wellness",
  description:
    "MelloLeaf Wellness privacy policy - how we collect, use, and protect your personal information.",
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

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="font-heading"
      style={{ fontSize: 16, fontWeight: 600, color: "#F5F3FF", marginBottom: 8, marginTop: 24 }}
    >
      {children}
    </h3>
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
    id: "information-we-collect",
    number: "01",
    title: "Information We Collect",
    content: (
      <>
        <Para>We collect information you provide directly to us, including:</Para>
        <Ul items={[
          "Name and email address when you subscribe to our newsletter",
          "Contact information when you submit a contact form",
          "Email address when you sign up for launch notifications",
          "Any information you voluntarily provide when communicating with us",
        ]} />
        <SubHeading>Automatically Collected</SubHeading>
        <Para>When you visit our website we may automatically collect:</Para>
        <Ul items={[
          "Browser type and version",
          "Pages visited and time spent",
          "Referring website",
          "General location (country/region level only)",
        ]} />
      </>
    ),
  },
  {
    id: "how-we-use",
    number: "02",
    title: "How We Use Your Information",
    content: (
      <>
        <Para>We use the information we collect to:</Para>
        <Ul items={[
          "Send newsletters and sleep tips you have subscribed to",
          "Notify you when Melly launches if you have requested this",
          "Respond to your questions and messages",
          "Improve our website and content",
          "Comply with legal obligations",
        ]} />
        <Para>
          We do not sell, rent, or trade your personal information to third parties under any circumstances.
        </Para>
      </>
    ),
  },
  {
    id: "cookies",
    number: "03",
    title: "Cookies",
    content: (
      <>
        <Para>Our website uses cookies to improve your experience. These include:</Para>
        <SubHeading>Essential cookies</SubHeading>
        <Para>Required for the website to function. These cannot be disabled.</Para>
        <SubHeading>Analytics cookies</SubHeading>
        <Para>Help us understand how visitors use our site. These are only set with your consent.</Para>
        <Para>You can control cookies through your browser settings at any time.</Para>
      </>
    ),
  },
  {
    id: "data-storage",
    number: "04",
    title: "Data Storage and Security",
    content: (
      <>
        <Para>
          Your data is stored securely using industry-standard encryption. We use reputable third-party services for email communication and website hosting, all of which comply with applicable data protection laws.
        </Para>
        <Para>
          We retain your personal information for as long as necessary to provide our services or as required by law. You may request deletion of your data at any time.
        </Para>
      </>
    ),
  },
  {
    id: "your-rights",
    number: "05",
    title: "Your Rights",
    content: (
      <>
        <Para>Under applicable law you have the right to:</Para>
        <Ul items={[
          "Access the personal information we hold about you",
          "Correct inaccurate information",
          "Request deletion of your data",
          "Withdraw consent at any time (e.g. unsubscribe from emails)",
          "Lodge a complaint with a relevant data protection authority",
        ]} />
        <Para>
          To exercise any of these rights contact us at{" "}
          <a href="mailto:hello@melloleaf.in" style={{ color: "#C084FC", textDecoration: "none" }}>
            hello@melloleaf.in
          </a>
        </Para>
      </>
    ),
  },
  {
    id: "third-parties",
    number: "06",
    title: "Third-Party Services",
    content: (
      <>
        <Para>We use the following third-party services that may process your data:</Para>
        <Ul items={[
          "Email service providers for newsletter delivery",
          "Website analytics (anonymised)",
          "Cloud hosting services",
        ]} />
        <Para>
          These services have their own privacy policies and we encourage you to review them.
        </Para>
      </>
    ),
  },
  {
    id: "children",
    number: "07",
    title: "Children's Privacy",
    content: (
      <Para>
        Our website and products are not intended for persons under 18 years of age. We do not knowingly collect personal information from minors. If you believe we have inadvertently collected information from a minor, please contact us immediately.
      </Para>
    ),
  },
  {
    id: "changes",
    number: "08",
    title: "Changes to This Policy",
    content: (
      <Para>
        We may update this privacy policy from time to time. When we do, we will update the last updated date at the top of this page. We encourage you to review this policy periodically.
      </Para>
    ),
  },
  {
    id: "contact-privacy",
    number: "09",
    title: "Contact",
    content: (
      <>
        <Para>For any privacy-related questions or requests:</Para>
        <ContactCard />
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="March 2025"
      intro="MelloLeaf Wellness LLP is committed to protecting your privacy. This policy explains what information we collect, how we use it, and your rights regarding your data."
      sections={sections}
    />
  );
}
