"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/#meet-melly", label: "Why Melly" },
  { href: "/sleep-science", label: "Sleep Science" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b border-[rgba(192,132,252,0.1)] transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(10,11,30,0.85)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/melloleaf-logo.png"
            alt="MelloLeaf"
            width={160}
            height={63}
            priority
            sizes="160px"
            className="hidden md:block"
          />
          <Image
            src="/images/melloleaf-logo.png"
            alt="MelloLeaf"
            width={130}
            height={51}
            priority
            sizes="130px"
            className="block md:hidden"
          />
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-[15px] text-textSecondary transition-colors hover:text-textPrimary"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="/product"
            className="rounded-full bg-accent px-5 py-2 text-[13px] font-medium text-background transition-colors hover:bg-accentBright"
          >
            Shop Melly
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="text-textPrimary md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[rgba(192,132,252,0.1)] bg-[rgba(10,11,30,0.95)] backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-4 px-6 py-5">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[15px] text-textSecondary transition-colors hover:text-textPrimary"
                    onClick={() => setMobileOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/product"
                  className="inline-block rounded-full bg-accent px-5 py-2 text-[13px] font-medium text-background transition-colors hover:bg-accentBright"
                  onClick={() => setMobileOpen(false)}
                >
                  Shop Melly
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
