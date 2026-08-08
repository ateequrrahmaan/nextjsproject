"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";
import { Project, ProjectCategory } from "@/types";
import { motion, AnimatePresence } from "framer-motion";

const categories: { label: string; value: ProjectCategory }[] = [
  { label: "ALL", value: "all" },
  { label: "BRANDING", value: "branding" },
  { label: "PRODUCT", value: "product" },
  { label: "WEB", value: "web" },
  { label: "E-COMMERCE", value: "ecommerce" },
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project: Project) => project.filterCategory === activeCategory);

  return (
    <section id="portfolio" className="py-20 md:py-32 border-t border-[var(--border)] scroll-mt-24">
      <Container>
        <SectionHeading
          number="02"
          category="SELECTED WORK"
          title="Recent projects across brand, product and web."
          description="A curated selection of work built with focus on craftsmanship, technical precision, and user experience."
        />

        {/* Portfolio Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-6">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.value;

            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => setActiveCategory(cat.value)}
                className={`relative px-4 py-2 text-xs font-mono font-semibold tracking-wider transition-colors duration-200 cursor-pointer rounded-full ${
                  isActive
                    ? "bg-[var(--foreground)] text-[var(--background)]"
                    : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)]"
                }`}
                aria-pressed={isActive}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Editorial Portfolio Grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project, index: number) => {
              // Determine grid span for asymmetrical layout based on filtered items count
              const gridSpan =
                filteredProjects.length === 5
                  ? index === 0
                    ? "lg:col-span-8"
                    : "lg:col-span-4"
                  : filteredProjects.length === 2
                  ? "lg:col-span-6"
                  : "lg:col-span-12";

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className={`group flex flex-col gap-4 cursor-pointer ${gridSpan}`}
                >
                  {/* Project Image Container */}
                  <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-[var(--surface)] border border-[var(--border)]">
                    <Image
                      src={project.image}
                      alt={`${project.title} — ${project.category}`}
                      fill
                      loading={index < 2 ? "eager" : "lazy"}
                      sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-103"
                    />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Year Tag */}
                    <div className="absolute top-4 right-4 px-2.5 py-1 rounded-md bg-[var(--background)]/90 backdrop-blur-xs border border-[var(--border)] text-xs font-mono font-medium text-[var(--foreground)]">
                      {project.year}
                    </div>
                  </div>

                  {/* Project Info & Metadata */}
                  <div className="flex items-start justify-between gap-4 pt-1">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                          {project.number}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors duration-200">
                          {project.title}
                        </h3>
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                        {project.category}
                      </p>
                      <p className="text-sm text-[var(--muted)] mt-1 line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    {/* Icon Indicator */}
                    <div className="p-2.5 rounded-full border border-[var(--border)] text-[var(--foreground)] group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
