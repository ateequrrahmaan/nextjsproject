"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";

const subscribe = () => () => {};
const getSnapshot = () => false;
const getServerSnapshot = () => true;

export function ThemeToggle() {
  const isServer = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light";
    const storedTheme = localStorage.getItem("form-theme") as "light" | "dark" | null;
    if (storedTheme) return storedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("form-theme", nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  };

  if (isServer) {
    return (
      <div className="w-9 h-9 rounded-full border border-[var(--border)] bg-[var(--surface)] opacity-50" />
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-colors duration-200 cursor-pointer"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? (
        <Moon className="w-4 h-4 text-[var(--foreground)] transition-transform duration-200 hover:rotate-12" />
      ) : (
        <Sun className="w-4 h-4 text-[var(--accent)] transition-transform duration-200 hover:rotate-45" />
      )}
    </button>
  );
}
