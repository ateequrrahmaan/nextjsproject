import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--border)] py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border)]">
          {/* Brand Info */}
          <div className="md:col-span-6 flex flex-col gap-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-1 text-2xl font-bold tracking-tighter text-[var(--foreground)]"
            >
              <span>FORM</span>
              <span className="text-[var(--accent)]">.</span>
            </Link>
            <p className="text-sm text-[var(--muted)] max-w-sm leading-relaxed">
              Digital experiences, thoughtfully made. An independent studio crafting identities, web platforms, and digital products.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--foreground)]">
              Navigation
            </p>
            <ul className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--foreground)]">
              Connect
            </p>
            <ul className="flex flex-col gap-2">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="mailto:hello@form.studio"
                  className="text-sm font-semibold text-[var(--accent)] hover:underline"
                >
                  hello@form.studio
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)] font-mono">
          <p>© 2026 FORM. All rights reserved.</p>
          <p>Designed & Engineered with Precision</p>
        </div>
      </Container>
    </footer>
  );
}
