"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Film,
  Github,
  Images,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { MediaModal } from "@/components/ui/MediaModal";
import { useIsDesktop } from "@/hooks/useIsDesktop";

function ProjectArchitectureStrip({ project }: { project: ProjectItem }) {
  const { flow } = project;

  const header = (
    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-metallic-300">
      <span>{flow.title}</span>
      <span className="text-steel-400">{flow.badge}</span>
    </div>
  );

  if (flow.layout === "list") {
    return (
      <div className="space-y-3">
        {header}
        <div className="space-y-2">
          {flow.steps.map((step, idx) => (
            <div
              key={step}
              className="titanium-node flex items-center justify-between rounded-lg px-3.5 py-2"
            >
              <span className="text-xs font-medium text-metallic-100">
                {step}
              </span>
              <span className="font-mono text-[10px] text-steel-400">
                0{idx + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (flow.layout === "grid") {
    return (
      <div className="space-y-3">
        {header}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {flow.steps.map((step, idx) => (
            <div
              key={step}
              className="titanium-node flex items-center justify-between rounded-lg px-2.5 py-2 sm:flex-col sm:items-start sm:gap-1"
            >
              <span className="font-mono text-[10px] text-steel-400">
                0{idx + 1}
              </span>
              <span className="text-[11px] font-medium text-metallic-100">
                {step}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {header}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {flow.steps.map((step, idx) => (
          <div
            key={step}
            className="titanium-node flex items-center justify-between rounded-lg px-3 py-2.5"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-steel-400">
                0{idx + 1}
              </span>
              <span className="text-xs font-medium text-metallic-100">
                {step}
              </span>
            </div>
            {idx < flow.steps.length - 1 && (
              <ArrowRight className="hidden h-3 w-3 text-metallic-400 lg:inline" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

let activePreviewVideo: HTMLVideoElement | null = null;

interface ProjectVideoPreviewProps {
  project: ProjectItem;
  isRagLayout: boolean;
  onOpenModal: (
    project: ProjectItem,
    tab: "screenshots" | "video",
    shotIndex?: number
  ) => void;
}

const ProjectVideoPreview = memo(function ProjectVideoPreview({
  project,
  isRagLayout,
  onOpenModal,
}: ProjectVideoPreviewProps) {
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hasMounted, setHasMounted] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const isReducedMotion = hasMounted && Boolean(prefersReducedMotion);
  const primaryShot = project.media.screenshots[0];
  const video = project.media.video;
  const showVideo = Boolean(video) && !hasVideoError;

  useEffect(() => {
    const el = containerRef.current;
    const videoEl = videoRef.current;
    if (!el || !videoEl || !showVideo || prefersReducedMotion) return;

    let isCurrentlyVisible = false;

    const tryPlay = () => {
      if (document.hidden || !isCurrentlyVisible) return;
      if (activePreviewVideo && activePreviewVideo !== videoEl) {
        activePreviewVideo.pause();
      }
      activePreviewVideo = videoEl;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Graceful fallback: keep poster visible if browser blocks autoplay
        });
      }
    };

    const pauseVideo = () => {
      videoEl.pause();
      if (activePreviewVideo === videoEl) {
        activePreviewVideo = null;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isCurrentlyVisible = entry.isIntersecting;
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          pauseVideo();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(el);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseVideo();
      } else if (isCurrentlyVisible) {
        tryPlay();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      pauseVideo();
    };
  }, [showVideo, prefersReducedMotion]);

  if (!primaryShot) return null;

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={() =>
        onOpenModal(project, showVideo ? "video" : "screenshots", 0)
      }
      aria-label={
        showVideo
          ? `Live Preview — open ${project.title} demo video`
          : `Preview — inspect ${project.title} screenshot`
      }
      className="relative block w-full overflow-hidden rounded-xl border border-white/15 bg-graphite-900 text-left transition-colors hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-400"
    >
      {showVideo && video ? (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={video.poster}
          aria-label={`${project.title} demo preview`}
          onError={() => setHasVideoError(true)}
          className="aspect-[16/10] w-full bg-graphite-950 object-cover object-top"
        >
          <source
            src={video.src}
            type={video.mimeType}
            onError={() => setHasVideoError(true)}
          />
        </video>
      ) : (
        <Image
          src={primaryShot.src}
          alt={primaryShot.alt}
          width={primaryShot.width}
          height={primaryShot.height}
          loading="lazy"
          sizes={
            isRagLayout
              ? "(max-width: 1024px) 94vw, 62vw"
              : "(max-width: 1024px) 94vw, 90vw"
          }
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.012]"
        />
      )}

      {/* Restrained edge gradient for readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite-950/55 via-transparent to-graphite-950/20"
      />

      {/* Restrained preview indicator */}
      <span className="glass-surface pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-metallic-100">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            showVideo && !isReducedMotion ? "bg-steel-400" : "bg-metallic-400"
          }`}
        />
        <span>
          {showVideo && !isReducedMotion ? "Live Preview" : "Preview"}
        </span>
      </span>
    </button>
  );
});

interface ProjectCaseStudyProps {
  project: ProjectItem;
  index: number;
  onOpenModal: (
    project: ProjectItem,
    tab: "screenshots" | "video",
    shotIndex?: number
  ) => void;
}

const ProjectCaseStudy = memo(function ProjectCaseStudy({
  project,
  index,
  onOpenModal,
}: ProjectCaseStudyProps) {
  const studyRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const enableScrollMotion = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: studyRef,
    offset: ["start end", "center center"],
  });

  const stageScale = useTransform(scrollYProgress, [0, 1], [0.955, 1]);
  const stageY = useTransform(scrollYProgress, [0, 1], [28, 0]);

  const primaryShot = project.media.screenshots[0];
  const secondaryShots = project.media.screenshots.slice(1);
  const isRagLayout = index === 1;

  return (
    <article
      ref={studyRef}
      className="border-t border-white/[0.12] py-16 first:border-t-0 first:pt-4 sm:py-24"
    >
      {/* Case Study Editorial Header */}
      <m.div
        initial={{ opacity: 0.9, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end"
      >
        <div className="space-y-3 lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-medium tracking-widest text-steel-400">
              {project.index}
            </span>
            <span className="h-px w-10 bg-white/20" />
            <span className="font-mono text-xs uppercase tracking-wider text-metallic-300">
              {project.subtitle}
            </span>
          </div>

          <h3 className="metallic-text text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
            <a href={`/projects/${project.id}`} className="transition-opacity hover:opacity-80">
              {project.title}
            </a>
          </h3>
        </div>

        <p className="text-sm leading-relaxed text-metallic-200 sm:text-base lg:col-span-5">
          {project.summary}
        </p>
      </m.div>

      {/* Visual Presentation Stage */}
      {primaryShot && (
        <m.div
          style={
            enableScrollMotion ? { scale: stageScale, y: stageY } : undefined
          }
          className={
            isRagLayout
              ? "grid items-start gap-6 lg:grid-cols-12"
              : "space-y-5"
          }
        >
          {/* Main Screenshot Cinema Surface */}
          <div
            className={
              isRagLayout
                ? "metallic-surface group overflow-hidden rounded-2xl p-2.5 sm:p-3.5 lg:col-span-8"
                : "metallic-surface group overflow-hidden rounded-2xl p-2.5 sm:p-4"
            }
          >
            <ProjectVideoPreview
              project={project}
              isRagLayout={isRagLayout}
              onOpenModal={onOpenModal}
            />

            {secondaryShots.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {secondaryShots.map((shot, sIdx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() =>
                        onOpenModal(project, "screenshots", sIdx + 1)
                      }
                      className="overflow-hidden rounded-lg border border-white/12 bg-graphite-900 transition-all hover:-translate-y-0.5 hover:border-white/30"
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        sizes="(max-width: 640px) 42vw, 180px"
                        className="aspect-[16/10] w-36 object-cover object-top opacity-85 transition-opacity hover:opacity-100 sm:w-44"
                      />
                    </button>
                  ))}
                </div>

                <span className="hidden font-mono text-[11px] text-metallic-400 sm:inline">
                  Click preview to inspect full resolution
                </span>
              </div>
            )}
          </div>

          {/* Distinct Architecture Topology Column (for Project 02) or Below-Stage Band */}
          {isRagLayout ? (
            <div className="glass-surface rounded-2xl p-5 lg:col-span-4">
              <ProjectArchitectureStrip project={project} />
            </div>
          ) : (
            <div className="glass-surface rounded-2xl p-5">
              <ProjectArchitectureStrip project={project} />
            </div>
          )}
        </m.div>
      )}

      {/* Engineering Details, Stack & Actions */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        <ul className="space-y-3 border-l border-white/15 pl-5 lg:col-span-7">
          {project.highlights.map((bullet, bIdx) => (
            <m.li
              key={bullet}
              initial={{ opacity: 0.9, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: prefersReducedMotion ? 0 : bIdx * 0.06,
                ease: "easeOut",
              }}
              className="text-sm leading-relaxed text-metallic-200 sm:text-[15px]"
            >
              {bullet}
            </m.li>
          ))}
        </ul>

        <div className="space-y-5 lg:col-span-5">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="titanium-node rounded-md px-2.5 py-1 font-mono text-[11px] text-metallic-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`/projects/${project.id}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-metallic-100 px-4 py-2 text-xs font-semibold text-graphite-950 transition-all hover:-translate-y-0.5 hover:bg-white"
            >
              <span>Read case study</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => onOpenModal(project, "screenshots", 0)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.09] px-4 py-2 text-xs font-medium text-white transition-all hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.14]"
            >
              <Images className="h-3.5 w-3.5 text-steel-400" />
              <span>
                Inspect Screenshots ({project.media.screenshots.length})
              </span>
            </button>

            {project.media.video && (
              <button
                type="button"
                onClick={() => onOpenModal(project, "video", 0)}
                className="titanium-node inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-metallic-100 transition-all hover:-translate-y-0.5 hover:border-white/30"
              >
                <Film className="h-3.5 w-3.5 text-steel-400" />
                <span>Watch Recording</span>
              </button>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="titanium-node inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-metallic-100 transition-all hover:-translate-y-0.5 hover:border-white/30"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Repository</span>
              </a>
            )}

            {project.status && (
              <span className="inline-flex items-center gap-2 rounded-xl border border-steel-400/30 bg-steel-400/10 px-4 py-2 text-xs font-medium text-steel-400">
                <span className="h-1.5 w-1.5 rounded-full bg-steel-400" />
                <span>{project.status}</span>
              </span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-metallic-100 px-4 py-2 text-xs font-semibold text-graphite-950 transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Application</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
});

export function Projects() {
  const [modalState, setModalState] = useState<{
    project: ProjectItem | null;
    tab: "screenshots" | "video";
    index: number;
  }>({
    project: null,
    tab: "screenshots",
    index: 0,
  });

  const openModal = useCallback(
    (
      project: ProjectItem,
      tab: "screenshots" | "video",
      index = 0
    ) => {
      setModalState({ project, tab, index });
    },
    []
  );

  const closeModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, project: null }));
  }, []);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/[0.12] pb-6 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-steel-400">
            Selected Projects
          </p>
          <h2 className="metallic-text text-2xl font-semibold tracking-tight sm:text-4xl">
            AI, Vision &amp; Full-Stack Builds
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-metallic-300">
          Four projects spanning IoT intrusion detection, real-time sign
          language recognition, library management, and retail intelligence.
        </p>
      </div>

      <div>
        {PROJECTS.map((project, idx) => (
          <ProjectCaseStudy
            key={project.id}
            project={project}
            index={idx}
            onOpenModal={openModal}
          />
        ))}
      </div>

      <MediaModal
        project={modalState.project}
        initialTab={modalState.tab}
        initialIndex={modalState.index}
        onClose={closeModal}
      />
    </section>
  );
}
