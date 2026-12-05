"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Image as ImageIcon,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface MediaModalProps {
  project: ProjectItem | null;
  initialTab?: "screenshots" | "video";
  initialIndex?: number;
  onClose: () => void;
}

export function MediaModal({
  project,
  initialTab = "screenshots",
  initialIndex = 0,
  onClose,
}: MediaModalProps) {
  const [activeTab, setActiveTab] = useState<"screenshots" | "video">(initialTab);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const stopVideoPlayback = useCallback(() => {
    const el = videoRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
  }, []);

  const handleClose = useCallback(() => {
    stopVideoPlayback();
    onClose();
  }, [stopVideoPlayback, onClose]);

  const handleTabChange = (tab: "screenshots" | "video") => {
    if (tab !== "video") {
      stopVideoPlayback();
    }
    setActiveTab(tab);
  };

  useEffect(() => {
    setActiveTab(initialTab);
    setActiveIndex(initialIndex);
  }, [project, initialTab, initialIndex]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
      if (activeTab === "screenshots" && project.media.screenshots.length > 1) {
        if (event.key === "ArrowRight") {
          setActiveIndex((prev) => (prev + 1) % project.media.screenshots.length);
        }
        if (event.key === "ArrowLeft") {
          setActiveIndex(
            (prev) =>
              (prev - 1 + project.media.screenshots.length) %
              project.media.screenshots.length
          );
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, activeTab, handleClose]);

  const activeScreenshot = project?.media.screenshots[activeIndex];

  return (
    <AnimatePresence>
      {project && (
        <m.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} media viewer`}
        >
          <m.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.98, y: 8 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, y: 8 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.2,
              ease: "easeOut",
            }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3.5 sm:px-5 sm:py-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-steel-400">
                  {project.index} / {project.subtitle}
                </p>
                <h3 className="text-base font-semibold text-metallic-100 sm:text-lg">
                  {project.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleTabChange("screenshots")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === "screenshots"
                      ? "border border-white/20 bg-white/10 text-metallic-100"
                      : "text-metallic-400 hover:text-metallic-200"
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>Screenshots ({project.media.screenshots.length})</span>
                </button>

                {project.media.video && (
                  <button
                    type="button"
                    onClick={() => handleTabChange("video")}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      activeTab === "video"
                        ? "border border-white/20 bg-white/10 text-metallic-100"
                        : "text-metallic-400 hover:text-metallic-200"
                    }`}
                  >
                    <Film className="h-3.5 w-3.5" />
                    <span>Demo Recording</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close media viewer"
                  className="ml-1 rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-metallic-300 transition-colors hover:bg-white/10 hover:text-metallic-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Viewport */}
            <div className="relative bg-graphite-950 p-3 sm:p-6">
              {activeTab === "screenshots" && activeScreenshot ? (
                <div className="space-y-4">
                  <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-graphite-900">
                    <Image
                      key={activeScreenshot.src}
                      src={activeScreenshot.src}
                      alt={activeScreenshot.alt}
                      width={activeScreenshot.width}
                      height={activeScreenshot.height}
                      sizes="(max-width: 1024px) 94vw, 960px"
                      className="max-h-[65vh] w-full object-contain"
                    />

                    {project.media.screenshots.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex(
                              (prev) =>
                                (prev - 1 + project.media.screenshots.length) %
                                project.media.screenshots.length
                            )
                          }
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-graphite-950/90 p-2 text-metallic-100 transition-colors hover:bg-graphite-800"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex(
                              (prev) =>
                                (prev + 1) % project.media.screenshots.length
                            )
                          }
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-graphite-950/90 p-2 text-metallic-100 transition-colors hover:bg-graphite-800"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs text-metallic-400">
                      {activeScreenshot.alt}
                    </p>
                    <span className="shrink-0 font-mono text-xs text-metallic-400">
                      {activeIndex + 1} / {project.media.screenshots.length}
                    </span>
                  </div>
                </div>
              ) : (
                project.media.video && (
                  <div className="space-y-3">
                    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-black">
                      <video
                        ref={videoRef}
                        key={project.media.video.src}
                        controls
                        playsInline
                        preload="none"
                        poster={project.media.video.poster}
                        className="max-h-[65vh] w-full"
                      >
                        <source
                          src={project.media.video.src}
                          type={project.media.video.mimeType}
                        />
                      </video>
                    </div>
                    <p className="font-mono text-xs text-metallic-400">
                      Optimized H.264 MP4 recording · Loads on playback
                    </p>
                  </div>
                )
              )}
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
