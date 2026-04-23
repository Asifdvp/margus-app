"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/about", label: "About Us", pill: false },
  { href: "/services", label: "Service", pill: false },
  { href: "/jobs", label: "All jobs", pill: true },
  { href: "/blog", label: "Blog", pill: false },
  { href: "/contact", label: "Contact", pill: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div
        className="relative mx-auto"
        style={{ maxWidth: 1440, paddingLeft: 80, paddingRight: 80 }}
      >
        {/* Desktop navbar — height 76px */}
        <nav className="hidden lg:flex items-center justify-between" style={{ height: 76 }}>
          {/* Logo — 165×56 */}
          <Link href="/" className="shrink-0">
            <Image
              src="/images/logo.png"
              alt="Margus Appliance"
              width={166}
              height={56}
              style={{ width: 166, height: 56, objectFit: "contain" }}
              priority
            />
          </Link>

          {/* Nav links — row, each link: padding 12px 24px, font Manrope 600 16px/24px */}
          <ul className="flex items-center">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex items-center justify-center text-black hover:text-primary transition-colors"
                  style={{
                    fontFamily: "var(--font-manrope), Manrope, sans-serif",
                    fontWeight: 600,
                    fontSize: 16,
                    lineHeight: "24px",
                    padding: "12px 24px",
                    borderRadius: link.pill ? 50 : 0,
                    gap: 10,
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Phone button — padding 12px 24px, bg #5723FF, border-radius 12px */}
          <Link
            href="tel:+12345678900"
            className="flex items-center text-white hover:opacity-90 transition-opacity"
            style={{
              background: "#5723FF",
              borderRadius: 12,
              padding: "12px 24px",
              gap: 4,
              fontFamily: "var(--font-manrope), Manrope, sans-serif",
              fontWeight: 600,
              fontSize: 16,
              lineHeight: "24px",
            }}
          >
            <PhoneIcon />
            +123 456 78 90
          </Link>
        </nav>

        {/* Mobile navbar */}
        <nav className="flex lg:hidden items-center justify-between" style={{ height: 76 }}>
          <Link href="/" className="shrink-0">
            <Image
              src="/images/logo.png"
              alt="Margus Appliance"
              width={130}
              height={44}
              style={{ height: 44, width: "auto", objectFit: "contain" }}
              priority
            />
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-lg"
            aria-label="Toggle menu"
          >
            <span className="block w-6 h-0.5 bg-black mb-1.5" />
            <span className="block w-6 h-0.5 bg-black mb-1.5" />
            <span className="block w-6 h-0.5 bg-black" />
          </button>
        </nav>

        {open && (
          <div
            className="lg:hidden bg-white rounded-2xl shadow-xl p-6 mb-4"
            style={{ marginLeft: -20, marginRight: -20 }}
          >
            <ul className="flex flex-col gap-1 mb-5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block text-black hover:text-primary transition-colors"
                    style={{
                      fontWeight: 600,
                      fontSize: 16,
                      padding: "12px 16px",
                      borderRadius: link.pill ? 50 : 8,
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="tel:+12345678900"
              className="flex items-center justify-center gap-1 text-white w-full"
              style={{
                background: "#5723FF",
                borderRadius: 12,
                padding: "12px 24px",
                fontWeight: 600,
                fontSize: 16,
              }}
            >
              <PhoneIcon />
              +123 456 78 90
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}
