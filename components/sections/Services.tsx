"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { ArrowUpRight, Palette, Layout, Code, Compass } from "lucide-react";
import { Service } from "@/types";
import { motion } from "framer-motion";

const iconMap = {
  palette: Palette,
  layout: Layout,
  code: Code,
  compass: Compass,
};

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 border-t border-[var(--border)] scroll-mt-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <SectionHeading
            number="01"
            category="SERVICES"
            title="Capabilities built around people and purpose."
            description="We partner with visionary founders and teams to craft meaningful digital touchpoints through four focused disciplines."
          />
        </motion.div>

        {/* Editorial Service Rows */}
        <div className="mt-12 divide-y divide-[var(--border)] border-b border-[var(--border)]">
          {services.map((service: Service, index: number) => {
            const IconComponent = iconMap[service.icon];

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
                className="group relative py-8 sm:py-10 transition-colors duration-300 hover:bg-[var(--surface)] px-4 sm:px-6 rounded-xl"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start md:items-center">
                  {/* Service Number & Icon */}
                  <div className="md:col-span-3 flex items-center gap-4">
                    <span className="font-mono text-sm sm:text-base font-semibold text-[var(--accent)]">
                      {service.number}
                    </span>
                    <div className="p-2.5 rounded-lg bg-[var(--surface-hover)] text-[var(--foreground)] group-hover:bg-[var(--accent)] group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="md:col-span-4 flex flex-col gap-1">
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
                      {service.subtitle}
                    </p>
                  </div>

                  {/* Description & Tags */}
                  <div className="md:col-span-4 flex flex-col gap-3">
                    <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--surface-hover)] text-[var(--muted)] border border-[var(--border)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover Arrow Interaction */}
                  <div className="hidden md:flex md:col-span-1 justify-end">
                    <div className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--muted)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white transition-all duration-300 group-hover:translate-x-1">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
