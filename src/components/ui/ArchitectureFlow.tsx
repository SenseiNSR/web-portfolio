"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Code2, Pause, Play, RotateCcw } from "lucide-react";
import type { Pipeline } from "@/data/caseStudies";

const STEP_MS = 2200;

export function ArchitectureFlow({ pipeline }: { pipeline: Pipeline }) {
  const { stages } = pipeline;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setPlaying(false);
  }, []);

  const play = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    setPlaying(true);
    setActive((prev) => (prev >= stages.length - 1 ? 0 : prev));
    timer.current = setInterval(() => {
      setActive((prev) => {
        if (prev >= stages.length - 1) {
          if (timer.current) clearInterval(timer.current);
          timer.current = null;
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, STEP_MS);
  }, [stages.length]);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  const select = (idx: number) => {
    stop();
    setActive(idx);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      select(Math.min(stages.length - 1, active + 1));
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      select(Math.max(0, active - 1));
    }
  };

  const stage = stages[active];
  const progress = stages.length > 1 ? active / (stages.length - 1) : 1;

  return (
    <div className="glass-surface rounded-2xl p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.1] pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-steel-400">
            {pipeline.title}
          </p>
          <p className="mt-1 text-sm text-metallic-300">{pipeline.caption}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={playing ? stop : play}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.07] px-3 py-1.5 text-xs font-medium text-metallic-100 transition-colors hover:border-white/30 hover:bg-white/[0.12]"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 text-steel-400" />}
            <span>{playing ? "Pause" : "Play flow"}</span>
          </button>
          <button
            type="button"
            onClick={() => select(0)}
            aria-label="Restart from first stage"
            className="rounded-lg border border-white/15 bg-white/[0.04] p-1.5 text-metallic-300 transition-colors hover:bg-white/[0.1] hover:text-metallic-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Progress rail */}
      <div className="mb-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
        <m.div
          className="h-full origin-left bg-gradient-to-r from-steel-500 to-steel-400"
          animate={{ scaleX: Math.max(progress, 0.04) }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      </div>

      {/* Stage nodes */}
      <div
        role="tablist"
        aria-label={pipeline.title}
        onKeyDown={onKey}
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stages.map((s, idx) => {
          const isActive = idx === active;
          const isDone = idx < active;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(idx)}
              className={`group relative flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition-all ${
                isActive
                  ? "border border-steel-400/60 bg-steel-400/[0.12] shadow-[0_0_22px_-6px_rgba(242,193,78,0.55)]"
                  : "titanium-node hover:-translate-y-0.5 hover:border-white/30"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] ${
                    isActive
                      ? "bg-steel-400 text-graphite-950"
                      : isDone
                        ? "bg-steel-400/25 text-steel-400"
                        : "bg-white/[0.06] text-metallic-300"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={`text-xs font-medium ${
                    isActive ? "text-white" : "text-metallic-100"
                  }`}
                >
                  {s.label}
                </span>
              </span>
              {idx < stages.length - 1 && (
                <ArrowRight
                  className={`hidden h-3 w-3 shrink-0 lg:inline ${
                    isDone || isActive ? "text-steel-400" : "text-metallic-500"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Detail panel */}
      <div className="mt-5 min-h-[150px] rounded-xl border border-white/[0.08] bg-graphite-950/60 p-5">
        <AnimatePresence mode="wait">
          <m.div
            key={stage.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            role="tabpanel"
            aria-live="polite"
            className="space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-metallic-100">
                <span className="mr-2 font-mono text-xs text-steel-400">
                  {String(active + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}
                </span>
                {stage.label}
              </h3>
              {stage.module && (
                <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-metallic-300">
                  <Code2 className="h-3 w-3 text-steel-400" />
                  {stage.module}
                </span>
              )}
            </div>
            <p className="text-sm leading-relaxed text-metallic-200">{stage.detail}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {stage.tech.map((t) => (
                <span
                  key={t}
                  className="titanium-node rounded-md px-2 py-0.5 font-mono text-[11px] text-metallic-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
