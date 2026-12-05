"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { MediaModal } from "@/components/ui/MediaModal";

export function ProjectMediaFrame({ project }: { project: ProjectItem }) {
  const [open, setOpen] = useState(false);
  const shot = project.media.screenshots[0];
  if (!shot) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge ${project.title} screenshot`}
        className="metallic-surface group block w-full overflow-hidden rounded-2xl p-2.5 text-left sm:p-3.5"
      >
        <span className="relative block overflow-hidden rounded-xl border border-white/15 bg-graphite-900">
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            priority
            sizes="(max-width: 1024px) 94vw, 1100px"
            className="w-full object-contain transition-transform duration-500 group-hover:scale-[1.01]"
          />
          <span className="glass-surface pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-metallic-100 opacity-0 transition-opacity group-hover:opacity-100">
            <Maximize2 className="h-3 w-3" /> Enlarge
          </span>
        </span>
      </button>
      <MediaModal
        project={open ? project : null}
        initialTab="screenshots"
        initialIndex={0}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
