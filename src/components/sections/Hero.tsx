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
            initial={false}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="titanium-node inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-steel-400" />
            <span className="font-mono text-[11px] tracking-wider text-metallic-200 uppercase sm:text-xs">
              {PROFILE.role} · {PROFILE.location.split(",")[0]}, India
            </span>
          </m.div>

          <div className="space-y-4">
            <m.h1
              initial={false}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
              className="metallic-text pb-1 text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.4rem]"
            >
              {PROFILE.name}
            </m.h1>

            <m.p
              initial={false}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
              className="text-xl font-medium tracking-tight text-metallic-100 sm:text-2xl lg:text-[1.75rem] lg:leading-snug"
            >
              {PROFILE.headline}
            </m.p>

            <m.p
              initial={false}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="max-w-2xl text-base leading-relaxed text-metallic-200 sm:text-lg"
            >
              {PROFILE.summary}
            </m.p>
          </div>

          <m.div
            initial={false}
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
                href="#contact"
                aria-label="Contact by email"
                className="titanium-node rounded-xl p-2.5 text-metallic-200 transition-all hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </m.div>
        </m.div>

        {/* Right: Transparent Cutout Portrait Integrated into Titanium Studio Environment */}
        <m.div
          initial={false}
          animate={{ y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          style={
            enableParallax
              ? { y: portraitY, scale: portraitScale, opacity: scrollOpacity }
              : undefined
          }
          className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:ml-auto lg:max-w-[460px]"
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

          {/* Studio rim light behind the cut-out */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6"
            style={{
              background:
                "radial-gradient(ellipse 62% 60% at 52% 42%, rgba(226,232,240,0.20) 0%, rgba(242,193,78,0.07) 46%, transparent 74%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[12%] bottom-[6%] top-[18%] rounded-full border border-white/[0.06]"
          />

          <div
            className="relative aspect-[791/823] w-full"
            style={{
              maskImage: "linear-gradient(to top, transparent 0%, #000 16%, #000 100%)",
              WebkitMaskImage: "linear-gradient(to top, transparent 0%, #000 16%, #000 100%)",
            }}
          >
            <Image
              src={PROFILE.portraitUrl}
              alt={PROFILE.name}
              width={PROFILE.portraitWidth}
              height={PROFILE.portraitHeight}
              priority
              sizes="(max-width: 640px) 340px, (max-width: 1024px) 400px, 460px"
              className="h-full w-full object-contain object-bottom drop-shadow-[0_24px_34px_rgba(0,0,0,0.5)]"
            />
          </div>

          <div className="glass-surface absolute bottom-[8%] left-2 inline-flex items-center gap-2 rounded-xl px-3 py-2 sm:left-0">
            <span className="h-1.5 w-1.5 rounded-full bg-steel-400" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-metallic-100">
              B.Tech CSE · VIT Bhopal
            </span>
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
