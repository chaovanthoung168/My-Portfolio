"use client";

import type React from "react";
import { useState } from "react";

const inputClass =
  "w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-[15px] text-foreground placeholder:text-muted-foreground/70 transition-colors duration-150 focus:border-accent";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      className="border-t border-border/60 px-6 py-24 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Intro + direct contact */}
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 bg-accent"
            />
            Contact
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Have a project in mind? I&apos;d love to hear about it. Drop me a
            message and let&apos;s create something amazing.
          </p>

          <dl className="mt-10 space-y-6 border-t border-border/70 pt-8">
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                Email
              </dt>
              <dd className="mt-1.5">
                <a
                  href="mailto:chaovanthoung168@gmail.com"
                  className="text-base font-semibold text-foreground transition-colors duration-150 hover:text-accent"
                >
                  chaovanthoung168@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted-foreground">
                Location
              </dt>
              <dd className="mt-1.5 text-base font-semibold text-foreground">
                Phnom Penh, Cambodia
              </dd>
            </div>
          </dl>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border/80 bg-card p-6 shadow-[0_24px_60px_-36px_rgba(2,6,23,0.45)] sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputClass}
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me about your project"
                  className={`${inputClass} resize-none`}
                  required
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-accent px-7 text-[15px] font-semibold text-accent-foreground shadow-[0_14px_34px_-16px_rgba(2,6,23,0.6)] transition-[background-color,transform] duration-150 hover:bg-accent/90 active:scale-[0.98]"
              >
                {submitted ? "Message sent" : "Send message"}
              </button>
              <p
                role="status"
                aria-live="polite"
                className={`text-sm text-muted-foreground transition-opacity duration-150 ${
                  submitted ? "opacity-100" : "opacity-0"
                }`}
              >
                Thanks for reaching out, I&apos;ll get back to you soon.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
