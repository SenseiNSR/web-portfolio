"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  FileText,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useIsDesktop } from "@/hooks/useIsDesktop";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const enableParallax = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.3]);

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-14"
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
        {/* Left: Editorial Typography */}
        <m.div
          style={enableParallax ? { y: textY, opacity: scrollOpacity } : undefined}
          className="relative z-10 space-y-7"
        >
          <m.div
            initial={prefersReducedMotion ? false : { y: 10 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="titanium-node inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-steel-400" />
            <span className="font-mono text-[11px] tracking-wider text-metallic-200 uppercase sm:text-xs">
              {PROFILE.name} · {PROFILE.role}
            </span>
          </m.div>

          <div className="space-y-4">
            <m.h1
              initial={prefersReducedMotion ? false : { y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
              className="metallic-text text-3xl font-semibold tracking-tight sm:text-5xl lg:text-[3.55rem] lg:leading-[1.07]"
            >
              {PROFILE.headline}
            </m.h1>

            <m.p
              initial={prefersReducedMotion ? false : { y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="max-w-2xl text-base leading-relaxed text-metallic-200 sm:text-lg"
            >
              {PROFILE.summary}
            </m.p>
          </div>

          <m.div
            initial={prefersReducedMotion ? false : { y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-metallic-100 px-5 py-2.5 text-sm font-semibold text-graphite-950 shadow-[0_10px_28px_-12px_rgba(255,255,255,0.45)] transition-all hover:-translate-y-0.5 hover:bg-white"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="titanium-node inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-metallic-100 transition-all hover:-translate-y-0.5 hover:border-white/30"
            >
              <FileText className="h-4 w-4 text-steel-400" />
              <span>View Resume</span>
            </a>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="titanium-node rounded-xl p-2.5 text-metallic-200 transition-all hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="titanium-node rounded-xl p-2.5 text-metallic-200 transition-all hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send Email"
                className="titanium-node rounded-xl p-2.5 text-metallic-200 transition-all hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </m.div>
        </m.div>

        {/* Right: Transparent Cutout Portrait Integrated into Titanium Studio Environment */}
        <m.div
          initial={prefersReducedMotion ? false : { y: 18, scale: 0.98 }}
          animate={{ y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          style={
            enableParallax
              ? { y: portraitY, scale: portraitScale, opacity: scrollOpacity }
              : undefined
          }
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:ml-auto lg:max-w-[420px]"
        >
          {/* Subtle directional studio rim lighting behind transparent silhouette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4"
            style={{
              background:
                "radial-gradient(ellipse 68% 66% at 54% 40%, rgba(226,232,240,0.22) 0%, rgba(163,184,212,0.08) 46%, transparent 74%)",
            }}
          />

          <div className="metallic-surface relative rounded-[1.75rem] p-2.5 sm:p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] border border-white/10">
              <Image
                src={PROFILE.portraitUrl}
                alt={PROFILE.name}
                width={PROFILE.portraitWidth}
                height={PROFILE.portraitHeight}
                priority
                sizes="(max-width: 640px) 340px, (max-width: 1024px) 380px, 420px"
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite-950/45 via-transparent to-transparent"
              />
            </div>
            <div className="glass-surface absolute -bottom-4 left-6 inline-flex items-center gap-2 rounded-xl px-3 py-2 sm:left-8">
              <span className="h-1.5 w-1.5 rounded-full bg-steel-400" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-metallic-100">
                B.Tech CSE · VIT Bhopal
              </span>
            </div>
          </div>
        </m.div>
      </div>

      {/* Scroll Indicator */}
      <div className="mt-10 hidden items-center gap-3 sm:mt-14 sm:flex">
        <a
          href="#projects"
          className="group inline-flex items-center gap-2.5 font-mono text-xs tracking-wider text-metallic-300 uppercase transition-colors hover:text-white"
        >
          <span className="titanium-node flex h-6 w-6 items-center justify-center rounded-full transition-colors group-hover:border-white/30">
            <ArrowDown className="h-3 w-3" />
          </span>
          <span>Scroll to explore selected projects</span>
        </a>
        <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
      </div>
    </section>
  );
}
