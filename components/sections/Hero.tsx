"use client";

import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-16 md:pt-40 md:pb-24 lg:pt-48 lg:pb-32 overflow-hidden scroll-mt-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column — Text & CTAs */}
          <motion.div
            className="lg:col-span-7 flex flex-col gap-6 md:gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--foreground)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              <span>Independent Digital Studio</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-[var(--foreground)] leading-[1.08]">
              Digital experiences,{" "}
              <span className="italic font-serif font-normal text-[var(--accent)]">
                thoughtfully
              </span>{" "}
              made.
            </h1>

            {/* Supporting Copy */}
            <p className="text-lg sm:text-xl text-[var(--muted)] max-w-xl leading-relaxed">
              We design and build identities, websites, and digital products for
              ambitious teams seeking clarity, precision, and lasting impact.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                href="#contact"
                variant="primary"
                size="lg"
                icon={<ArrowUpRight className="w-5 h-5" />}
              >
                Start a Project
              </Button>
              <Button
                href="#portfolio"
                variant="outline"
                size="lg"
                icon={<ArrowDownRight className="w-5 h-5" />}
              >
                View Our Work
              </Button>
            </div>

            {/* Subtle Studio Indicators */}
            <div className="pt-8 grid grid-cols-3 gap-6 border-t border-[var(--border)] max-w-md">
              <div>
                <p className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
                  100%
                </p>
                <p className="text-xs text-[var(--muted)] font-medium mt-0.5">
                  Bespoke Craft
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
                  01–04
                </p>
                <p className="text-xs text-[var(--muted)] font-medium mt-0.5">
                  Core Disciplines
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
                  Global
                </p>
                <p className="text-xs text-[var(--muted)] font-medium mt-0.5">
                  Remote & Direct
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Asymmetric Editorial Visual Composition */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)] p-3 shadow-lg group">
              <div className="relative aspect-4/3 sm:aspect-16/10 lg:aspect-4/5 rounded-xl overflow-hidden">
                <Image
                  src="/images/general/hero-composition.jpg"
                  alt="FORM. Design Studio Visual Composition"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-102"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              {/* Floating Badge Detail */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[var(--background)]/95 backdrop-blur-md border border-[var(--border)] flex items-center justify-between shadow-md">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[var(--surface)] text-[var(--accent)]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">
                      FORM. Design Studio
                    </p>
                    <p className="text-xs text-[var(--muted)]">
                      Strategy · Identity · Development
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono text-[var(--muted)] bg-[var(--surface)] px-2.5 py-1 rounded-md border border-[var(--border)]">
                  Est. 2026
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
