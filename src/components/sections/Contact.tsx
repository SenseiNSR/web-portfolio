"use client";

import { m, useReducedMotion } from "framer-motion";
import { FileText, Github, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Contact() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-16 pt-12 sm:px-6 sm:pb-24"
    >
      <m.div
        initial={prefersReducedMotion ? false : { opacity: 0.9, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="metallic-surface rounded-2xl p-6 sm:p-10 lg:p-12"
      >
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-steel-400">
              Contact
            </p>
            <h2 className="metallic-text text-2xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s connect
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-metallic-300 sm:text-base">
              Open to conversations around AI/ML, computer vision, full-stack
              development, and software engineering opportunities.
            </p>
            <div className="flex flex-col gap-1.5 pt-1 font-mono text-xs text-metallic-400 sm:flex-row sm:gap-5">
              <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-metallic-100">
                <Phone className="h-3.5 w-3.5 text-steel-400" />
                {PROFILE.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-steel-400" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-metallic-100 px-4 py-2.5 text-sm font-semibold text-graphite-950 transition-transform hover:-translate-y-0.5 hover:bg-white"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </a>

            <a
              href={PROFILE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-metallic-100 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-metallic-100 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-metallic-100 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-metallic-100 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
            >
              <FileText className="h-4 w-4 text-steel-400" />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[0.08] pt-6 font-mono text-xs text-metallic-500 sm:flex-row sm:items-center">
          <span>
            {PROFILE.name} — {PROFILE.role}
          </span>
          <span>Built with Next.js, TypeScript &amp; Tailwind CSS</span>
        </div>
      </m.div>
    </footer>
  );
}
