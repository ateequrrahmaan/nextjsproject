import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number?: string;
  category: string;
  title: string;
  description?: string;
  className?: string;
  alignment?: "left" | "center";
}

export function SectionHeading({
  number,
  category,
  title,
  description,
  className,
  alignment = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 pb-8 md:pb-12 border-b border-[var(--border)]",
        alignment === "center" ? "items-center text-center mx-auto max-w-3xl" : "max-w-4xl",
        className
      )}
    >
      <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[var(--accent)]">
        {number && <span>{number}</span>}
        {number && <span>/</span>}
        <span>{category}</span>
      </div>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[var(--foreground)] leading-[1.15]">
        {title}
      </h2>

      {description && (
        <p className="text-base sm:text-lg text-[var(--muted)] max-w-2xl leading-relaxed mt-1">
          {description}
        </p>
      )}
    </div>
  );
}
