import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--accent)] selection:text-white">
      {/* Header Bar */}
      <header className="py-6 border-b border-[var(--border)]">
        <Container className="flex items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-1 text-2xl font-bold tracking-tighter text-[var(--foreground)]"
          >
            <span>FORM</span>
            <span className="text-[var(--accent)]">.</span>
          </Link>
        </Container>
      </header>

      {/* Main 404 Content */}
      <main className="py-24 flex-1 flex items-center">
        <Container className="flex flex-col items-center text-center max-w-2xl mx-auto gap-6">
          <span className="font-mono text-sm font-semibold uppercase tracking-widest text-[var(--accent)] bg-[var(--surface)] px-3 py-1 rounded-full border border-[var(--border)]">
            Error 404
          </span>

          <h1 className="text-6xl sm:text-7xl font-bold tracking-tighter text-[var(--foreground)]">
            Page Not Found
          </h1>

          <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-md">
            This page doesn&apos;t exist. The path you&apos;re looking for couldn&apos;t be found or may have been relocated.
          </p>

          <div className="pt-4">
            <Button
              href="/"
              variant="primary"
              size="lg"
              icon={<ArrowLeft className="w-5 h-5" />}
              iconPosition="left"
            >
              Back to Home
            </Button>
          </div>
        </Container>
      </main>

      {/* Minimal Footer Bar */}
      <footer className="py-6 border-t border-[var(--border)] text-xs text-center font-mono text-[var(--muted)]">
        <Container>
          <p>© 2026 FORM. All rights reserved.</p>
        </Container>
      </footer>
    </div>
  );
}
