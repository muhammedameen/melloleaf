import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Image from "next/image";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0B1E",
};

export const metadata: Metadata = {
  metadataBase: new URL('https://melloleaf.in'),
  title: "MelloLeaf Wellness | Natural Sleep Gummies India | Pop a Melly",
  description:
    "MelloLeaf Wellness makes Melly - natural, non-habit forming sleep gummies that help you fall asleep faster, sleep deeper, and wake up refreshed. Be your best slept self.",
  keywords: [
    "sleep gummies india",
    "natural sleep supplements",
    "melatonin gummies",
    "sleep better india",
    "melly sleep gummies",
    "melloleaf wellness",
    "non habit forming sleep aid",
    "sleep supplement india",
  ],
  icons: {
    icon: "/images/melloleaf-favicon.png",
    apple: "/images/melloleaf-favicon.png",
  },
  openGraph: {
    title: "MelloLeaf Wellness | Sleep Better Tonight",
    description:
      "Natural sleep gummies crafted for people who deserve better rest. Pop a Melly. Be your best slept self.",
    url: "https://melloleaf.in",
    siteName: "MelloLeaf Wellness",
    images: [
      {
        url: "/images/og-image.jpg",
        alt: "MelloLeaf Wellness - Natural Sleep Gummies",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MelloLeaf Wellness | Sleep Better",
    description: "Natural sleep gummies for better rest. Non-habit forming.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://melloleaf.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "MelloLeaf Wellness",
              "url": "https://melloleaf.in",
              "logo": "https://melloleaf.in/images/melloleaf-logo.png",
              "description": "MelloLeaf Wellness makes Melly - natural, non-habit forming sleep gummies for India.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "HeadQ Pvt Ltd, 1302, 3rd Floor, Hilite Business Park, Palazhi",
                "addressLocality": "Kozhikode",
                "addressRegion": "Kerala",
                "postalCode": "673014",
                "addressCountry": "IN"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-95395-12022",
                "contactType": "customer service",
                "email": "hello@melloleaf.in"
              },
            })
          }}
        />
      </head>
      <body className="bg-background text-primary font-sans antialiased">
        {/* Global atmospheric wave - blends onto every dark page */}
        <div
          aria-hidden
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 40,
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          <Image
            src="/images/IMG_1208.PNG"
            alt=""
            fill
            sizes="100vw"
            priority
            style={{
              objectFit: "cover",
              objectPosition: "center",
              opacity: 0.07,
              mixBlendMode: "screen",
            }}
          />
        </div>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg"
          style={{ background: '#C084FC', color: '#0A0B1E', fontFamily: 'var(--font-heading),sans-serif', fontWeight: 700 }}
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
