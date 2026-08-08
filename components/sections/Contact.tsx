"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ContactFormData, ContactFormErrors } from "@/types";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

const MAX_MESSAGE_LENGTH = 500;

export function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: ContactFormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please tell us about your project.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Please include a brief message (at least 10 characters).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field error on change
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate clean frontend submission state transition
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    }, 600);
  };

  return (
    <section id="contact" className="py-20 md:py-32 border-t border-[var(--border)] scroll-mt-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column — Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <SectionHeading
              number="03"
              category="LET'S TALK"
              title="Have a project in mind?"
              description="Tell us a little about what you're building. We'll review your project details and respond within one business day."
            />

            <div className="flex flex-col gap-6 pt-4 border-t border-[var(--border)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                  Direct Email
                </p>
                <a
                  href="mailto:hello@form.studio"
                  className="text-xl font-bold text-[var(--foreground)] hover:text-[var(--accent)] transition-colors mt-1 inline-block"
                >
                  hello@form.studio
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                  Location & Hours
                </p>
                <p className="text-sm text-[var(--foreground)] font-medium mt-1">
                  Global Studio — Remote First
                </p>
                <p className="text-xs text-[var(--muted)] mt-0.5">
                  Mon — Fri: 09:00 – 18:00 UTC
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Contact Form */}
          <div className="lg:col-span-7 bg-[var(--surface)] p-6 sm:p-10 rounded-2xl border border-[var(--border)]">
            {isSubmitted ? (
              <div
                role="status"
                aria-live="polite"
                className="py-12 flex flex-col items-center text-center gap-4 animate-in fade-in duration-300"
              >
                <div className="p-3 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--foreground)]">
                  Inquiry Received
                </h3>
                <p className="text-sm sm:text-base text-[var(--muted)] max-w-md">
                  Thanks — your message has been received. Our studio team will review your request and get back to you shortly.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4"
                >
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                {/* Name Input */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]"
                  >
                    Your Name <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Jenkins"
                    className={`w-full px-4 py-3 rounded-xl bg-[var(--background)] border text-sm text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                      errors.name ? "border-red-500" : "border-[var(--border)]"
                    }`}
                  />
                  {errors.name && (
                    <span
                      id="name-error"
                      role="alert"
                      className="text-xs text-red-500 flex items-center gap-1 mt-0.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </span>
                  )}
                </div>

                {/* Email Input */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]"
                  >
                    Email Address <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. sarah@company.com"
                    className={`w-full px-4 py-3 rounded-xl bg-[var(--background)] border text-sm text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                      errors.email ? "border-red-500" : "border-[var(--border)]"
                    }`}
                  />
                  {errors.email && (
                    <span
                      id="email-error"
                      role="alert"
                      className="text-xs text-red-500 flex items-center gap-1 mt-0.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </span>
                  )}
                </div>

                {/* Message Textarea with Character Counter */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="message"
                      className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]"
                    >
                      Project Details <span className="text-[var(--accent)]">*</span>
                    </label>
                    <span
                      aria-live="polite"
                      className={`text-xs font-mono ${
                        formData.message.length >= MAX_MESSAGE_LENGTH
                          ? "text-red-500 font-bold"
                          : "text-[var(--muted)]"
                      }`}
                    >
                      {formData.message.length} / {MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    maxLength={MAX_MESSAGE_LENGTH}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project goals, scope, and timeline..."
                    className={`w-full px-4 py-3 rounded-xl bg-[var(--background)] border text-sm text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-y ${
                      errors.message ? "border-red-500" : "border-[var(--border)]"
                    }`}
                  />
                  {errors.message && (
                    <span
                      id="message-error"
                      role="alert"
                      className="text-xs text-red-500 flex items-center gap-1 mt-0.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </span>
                  )}
                </div>

                {/* Submit Action */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full mt-2"
                  icon={<Send className="w-4 h-4" />}
                >
                  {isSubmitting ? "Sending Inquiry..." : "Send Inquiry"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
