"use client";

import { useRef, useState } from "react";
import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDownUp, ArrowRight } from "lucide-react";
import { CAPABILITY_DOMAINS, type CapabilityDomain } from "@/data/portfolio";
import { useIsDesktop } from "@/hooks/useIsDesktop";

function DomainDiagram({
  domain,
  animated = true,
}: {
  domain: CapabilityDomain;
  animated?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animated && !prefersReducedMotion;
  const diagram = domain.diagram;

  const header = (
    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-metallic-300">
      <span>{diagram.title}</span>
      <span className="text-steel-400">{diagram.badge}</span>
    </div>
  );

  if (diagram.kind === "layers") {
    return (
      <div className="space-y-3.5" aria-label={`${domain.title} ${diagram.title}`}>
        {header}
        <div className="space-y-2">
          {diagram.layers.map((row, idx) => (
            <m.div
              key={row.layer}
              initial={shouldAnimate ? { opacity: 0.35, x: -8 } : false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.22, delay: shouldAnimate ? idx * 0.055 : 0 }}
              className="titanium-node flex flex-col justify-between gap-1 rounded-xl px-4 py-2.5 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-steel-400">
                  L{idx + 1}
                </span>
                <span className="text-xs font-medium text-metallic-100">
                  {row.layer}
                </span>
              </div>
              <span className="font-mono text-[11px] text-metallic-300">
                {row.detail}
              </span>
            </m.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3.5" aria-label={`${domain.title} ${diagram.title}`}>
      {header}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
        {diagram.steps.map((step, idx) => (
          <m.div
            key={step}
            initial={shouldAnimate ? { opacity: 0.35, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: shouldAnimate ? idx * 0.05 : 0 }}
            className="titanium-node flex items-center justify-between rounded-xl px-3 py-2.5 sm:flex-col sm:items-start sm:gap-2.5"
          >
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-steel-400">
              <span>0{idx + 1}</span>
              {idx < diagram.steps.length - 1 && (
                <ArrowRight className="hidden h-2.5 w-2.5 sm:inline" />
              )}
            </div>
            <span className="text-xs font-medium text-metallic-100">
              {step}
            </span>
          </m.div>
        ))}
      </div>

      <m.div
        initial={shouldAnimate ? { opacity: 0.4, y: 5 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: shouldAnimate ? 0.22 : 0 }}
        className="titanium-node flex items-center justify-between rounded-xl px-4 py-2.5 font-mono text-[11px] text-metallic-200"
      >
        <span>{diagram.footerLeft}</span>
        <svg
          width="110"
          height="14"
          viewBox="0 0 110 14"
          className="hidden text-steel-400 sm:block"
          aria-hidden="true"
        >
          <m.path
            d="M4 7 H106"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="3 3"
            initial={shouldAnimate ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        </svg>
        <span className="inline-flex items-center gap-1.5 text-steel-400">
          <ArrowDownUp className="h-3 w-3" />
          {diagram.footerRight}
        </span>
      </m.div>
    </div>
  );
}

function DomainStagePanel({
  domain,
  animated = true,
}: {
  domain: CapabilityDomain;
  animated?: boolean;
}) {
  return (
    <div className="glass-surface rounded-2xl p-6 xl:p-8">
      <DomainDiagram domain={domain} animated={animated} />

      <div className="mt-6 border-t border-white/[0.12] pt-5">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-metallic-300">
          Tools &amp; Technologies
        </p>
        <div className="flex flex-wrap gap-2">
          {domain.technologies.map((tech) => (
            <span
              key={tech}
              className="titanium-node rounded-lg px-3 py-1.5 font-mono text-xs text-metallic-100"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const JUMP_FRACTIONS = [0.05, 0.36, 0.62, 0.88];

function PinnedCapabilities() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    const next =
      clamped >= 0.995
        ? CAPABILITY_DOMAINS.length - 1
        : Math.min(
            CAPABILITY_DOMAINS.length - 1,
            Math.floor(clamped * CAPABILITY_DOMAINS.length)
          );
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  const jumpToDomain = (idx: number) => {
    setActiveIndex(idx);
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const startY = window.scrollY + rect.top;
    const endY = window.scrollY + rect.bottom - window.innerHeight;
    const scrollable = endY - startY;
    if (scrollable <= 0) return;
    const targetProgress = JUMP_FRACTIONS[idx] ?? 0.05;
    window.scrollTo({
      top: startY + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  // Single source of truth: every panel, label, counter, and diagram reads activeDomain
  const activeDomain = CAPABILITY_DOMAINS[activeIndex] ?? CAPABILITY_DOMAINS[0];

  return (
    <div ref={trackRef} className="relative h-[260vh]">
      <div className="sticky top-20 flex min-h-[calc(100vh-6rem)] items-center">
        <div className="w-full space-y-8">
          {/* Top Section Header + Synchronized Progress Bar */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.12] pb-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-steel-400">
                Skills
              </p>
              <h2 className="metallic-text mt-1.5 text-3xl font-semibold tracking-tight xl:text-4xl">
                What I Work With
              </h2>
            </div>

            <div className="w-full max-w-sm space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {CAPABILITY_DOMAINS.map((domain, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={domain.id}
                        type="button"
                        onClick={() => jumpToDomain(idx)}
                        aria-current={isActive ? "step" : undefined}
                        className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                          isActive
                            ? "border border-white/30 bg-white/15 text-white"
                            : "text-metallic-400 hover:bg-white/[0.06] hover:text-metallic-200"
                        }`}
                      >
                        {domain.index}
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-xs text-metallic-300">
                  {activeDomain.index} / 0{CAPABILITY_DOMAINS.length}
                </span>
              </div>

              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/12">
                <m.div
                  style={{ scaleX: progressScaleX, originX: 0 }}
                  className="h-full w-full bg-gradient-to-r from-metallic-300 via-steel-400 to-white"
                />
              </div>
            </div>
          </div>

          {/* Atomic synchronized active domain stage (no exit-queue desync) */}
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left: Active Capability Narrative */}
            <m.div
              key={`narrative-${activeDomain.id}`}
              initial={{ opacity: 0.25, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="space-y-5 lg:col-span-5"
            >
              <span className="inline-block font-mono text-sm tracking-widest text-steel-400">
                {activeDomain.index}
              </span>

              <h3 className="metallic-text text-3xl font-semibold tracking-tight xl:text-4xl">
                {activeDomain.title}
              </h3>

              <p className="text-base leading-relaxed text-metallic-200">
                {activeDomain.description}
              </p>

              {/* Domain switcher list synced to activeIndex */}
              <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-white/[0.1] pt-4">
                {CAPABILITY_DOMAINS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToDomain(idx)}
                    className={`font-mono text-xs transition-colors ${
                      idx === activeIndex
                        ? "font-medium text-white"
                        : "text-metallic-400 hover:text-metallic-200"
                    }`}
                  >
                    {item.index} {item.title}
                  </button>
                ))}
              </div>
            </m.div>

            {/* Right: Synchronized Frosted Glass Visual Stage */}
            <m.div
              key={`stage-${activeDomain.id}`}
              initial={{ opacity: 0.25, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              <DomainStagePanel domain={activeDomain} animated />
            </m.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Capabilities() {
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const usePinnedMode = isDesktop && !prefersReducedMotion;

  return (
    <section
      id="capabilities"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20"
    >
      {usePinnedMode ? (
        <PinnedCapabilities />
      ) : (
        <div className="space-y-10">
          <div className="border-b border-white/[0.12] pb-6">
            <p className="font-mono text-xs uppercase tracking-widest text-steel-400">
              Skills
            </p>
            <h2 className="metallic-text mt-2 text-2xl font-semibold tracking-tight sm:text-4xl">
              What I Work With
            </h2>
          </div>

          <div className="space-y-10">
            {CAPABILITY_DOMAINS.map((domain) => (
              <div
                key={domain.id}
                className="grid gap-6 border-t border-white/[0.1] pt-8 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:items-center"
              >
                <div className="space-y-3 lg:col-span-5">
                  <span className="font-mono text-xs tracking-widest text-steel-400">
                    {domain.index}
                  </span>
                  <h3 className="metallic-text text-2xl font-semibold tracking-tight sm:text-3xl">
                    {domain.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-metallic-200 sm:text-base">
                    {domain.description}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <DomainStagePanel domain={domain} animated={false} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
