"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Send, Sparkles } from "lucide-react";
import { useObservatory } from "@/context/ObservatoryContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ButterflyMark, StarFourPoint } from "@/components/ui/ButterflyMark";

export function ContactSection() {
  const { triggerReaction, reducedMotion } = useObservatory();
  const { contact, identity } = PORTFOLIO_DATA;

  const [selectedTopic, setSelectedTopic] = useState<string>(contact.topics[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      triggerReaction("sparkle");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback mailto open if clipboard blocked
      window.location.href = `mailto:${identity.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please share your name, email address, and a brief note.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg("Please enter a valid email address so Lakshita can reply.");
      return;
    }

    setSent(true);
    triggerReaction("celebrate");
  };

  return (
    <section
      id="section-contact"
      className="relative min-h-[100svh] flex items-end md:items-center px-5 sm:px-8 lg:px-14 pt-24 pb-16 md:py-32 pointer-events-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--scrim-gradient)" }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="pointer-events-auto w-full lg:max-w-[55%] space-y-6">
          <div data-gsap-reveal>
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.22em] text-[var(--accent-lavender)] mb-2.5">
              <StarFourPoint className="w-3 h-3" />
              <span>{contact.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
              {contact.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[var(--text-secondary)] max-w-lg">
              {contact.subtitle}
            </p>
          </div>

          {/* Direct Signal Composer */}
          <div data-gsap-reveal className="glass-panel-strong rounded-3xl p-5 sm:p-7 shadow-2xl">
            {sent ? (
              <motion.div
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center space-y-4"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-mint)]/20 text-[var(--accent-mint)] border border-[var(--accent-mint)]/40">
                  <ButterflyMark className="w-7 h-7" />
                </div>
                <h3 className="font-display text-3xl font-medium text-[var(--text-primary)]">
                  Signal Dispatched Across the Stars
                </h3>
                <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                  Thank you, <span className="font-semibold text-[var(--text-primary)]">{name}</span>.
                  Your note regarding{" "}
                  <span className="text-[var(--accent-lavender)]">{selectedTopic}</span> has been
                  prepared — you can also reach me directly at{" "}
                  <a
                    href={`mailto:${identity.email}?subject=${encodeURIComponent(
                      `[${selectedTopic}] From ${name}`
                    )}&body=${encodeURIComponent(message)}`}
                    className="underline text-[var(--accent-mint)]"
                  >
                    {identity.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage("");
                  }}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-medium glass-panel text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent-lavender)]" />
                  Send Another Note
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Topic selector chips */}
                <div>
                  <span className="block font-mono-code text-[10px] uppercase tracking-widest text-[var(--text-muted)] mb-2">
                    Select Frequency
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {contact.topics.map((topic) => {
                      const active = selectedTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setSelectedTopic(topic)}
                          className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-all cursor-pointer ${
                            active
                              ? "bg-[var(--accent-lavender)] text-[#090814] font-semibold"
                              : "border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="sr-only">Your name</span>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/45 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-lavender)]"
                    />
                  </label>
                  <label className="block">
                    <span className="sr-only">Email address</span>
                    <input
                      type="email"
                      placeholder="you@studio.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/45 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-lavender)]"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="sr-only">Your message</span>
                  <textarea
                    rows={3}
                    placeholder="Tell me about the world or product you want to build..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/45 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-lavender)] resize-none"
                  />
                </label>

                {errorMsg && (
                  <p role="alert" className="text-xs text-[var(--accent-blush)] font-medium">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-mono-code border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
                        <span className="text-[var(--accent-mint)]">Copied {identity.email}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{identity.email}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold bg-[var(--accent-mint)] text-[#090814] shadow-[0_8px_24px_var(--glow-mint)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span>Send Signal</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Social Constellation Links & Minimal Footer */}
          <div data-gsap-reveal className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap gap-2">
              {identity.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full glass-panel px-3.5 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <span>{soc.label}</span>
                  <ArrowUpRight className="w-3 h-3 text-[var(--accent-lavender)]" />
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2 font-mono-code text-[11px] text-[var(--text-muted)]">
              <Mail className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
              <span>Crafted by {identity.name} · 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
