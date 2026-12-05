import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Github, Lightbulb, Target, Wrench } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { TopographicBg } from "@/components/layout/TopographicBg";
import { CursorGlow } from "@/components/layout/CursorGlow";
import { Contact } from "@/components/sections/Contact";
import { ArchitectureFlow } from "@/components/ui/ArchitectureFlow";
import { ProjectMediaFrame } from "@/components/ui/ProjectMediaFrame";
import { PROJECTS, PROFILE } from "@/data/portfolio";
import { CASE_STUDIES } from "@/data/caseStudies";

type Params = { id: string };

export function generateStaticParams(): Params[] {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return {};
  const title = `${project.title} — ${project.subtitle} | ${PROFILE.name}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: { title, description: project.summary, url: `/projects/${project.id}` },
    twitter: { title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const idx = PROJECTS.findIndex((p) => p.id === id);
  const project = PROJECTS[idx];
  const study = CASE_STUDIES[id];
  if (!project || !study) notFound();

  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div className="relative min-h-screen text-metallic-100">
      <TopographicBg />
      <CursorGlow />
      <div className="relative z-10">
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12">
          <a
            href="/#projects"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-metallic-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            All projects
          </a>

          {/* Header */}
          <header className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-medium tracking-widest text-steel-400">
                  {project.index}
                </span>
                <span className="h-px w-10 bg-white/20" />
                <span className="font-mono text-xs uppercase tracking-wider text-metallic-300">
                  {project.subtitle}
                </span>
              </div>
              <h1 className="metallic-text text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
            </div>
            <p className="text-sm leading-relaxed text-metallic-200 sm:text-base lg:col-span-5">
              {project.summary}
            </p>
          </header>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-metallic-100 px-4 py-2 text-xs font-semibold text-graphite-950 transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                <Github className="h-3.5 w-3.5" />
                <span>View source on GitHub</span>
              </a>
            )}
            {project.status && (
              <span className="inline-flex items-center gap-2 rounded-xl border border-steel-400/30 bg-steel-400/10 px-4 py-2 text-xs font-medium text-steel-400">
                <span className="h-1.5 w-1.5 rounded-full bg-steel-400" />
                {project.status}
              </span>
            )}
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((t) => (
                <span
                  key={t}
                  className="titanium-node rounded-md px-2.5 py-1 font-mono text-[11px] text-metallic-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Screenshot */}
          <div className="mt-10">
            <ProjectMediaFrame project={project} />
          </div>

          {/* Key facts */}
          <section aria-label="Key facts" className="mt-12">
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {study.facts.map((f) => (
                <div key={f.label} className="metallic-surface rounded-xl p-4">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-metallic-400">
                    {f.label}
                  </dt>
                  <dd className="mt-1.5 text-base font-semibold text-metallic-100">{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Problem & approach */}
          <section className="mt-16 grid gap-10 border-t border-white/[0.1] pt-12 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-steel-400">
                <Target className="h-4 w-4" /> The problem
              </p>
              <p className="text-base leading-relaxed text-metallic-200">{study.problem}</p>
            </div>
            <div className="space-y-4 lg:col-span-8">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-steel-400">
                <Wrench className="h-4 w-4" /> How I built it
              </p>
              <div className="space-y-4 border-l border-white/15 pl-5">
                {study.approach.map((para) => (
                  <p key={para} className="text-sm leading-relaxed text-metallic-200 sm:text-[15px]">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* Architecture */}
          <section className="mt-16 border-t border-white/[0.1] pt-12">
            <p className="font-mono text-xs uppercase tracking-widest text-steel-400">
              Architecture
            </p>
            <h2 className="metallic-text mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              How it works
            </h2>
            <div className="mt-8 space-y-6">
              {study.pipelines.map((p) => (
                <ArchitectureFlow key={p.title} pipeline={p} />
              ))}
            </div>
          </section>

          {/* Data model */}
          {study.dataModel && (
            <section className="mt-16 border-t border-white/[0.1] pt-12">
              <p className="font-mono text-xs uppercase tracking-widest text-steel-400">
                {study.dataModel.title}
              </p>
              <p className="mt-2 text-sm text-metallic-300">{study.dataModel.caption}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {study.dataModel.tables.map((t) => (
                  <div key={t.name} className="metallic-surface rounded-xl p-4">
                    <p className="font-mono text-sm font-semibold text-steel-400">{t.name}</p>
                    <ul className="mt-3 space-y-1.5 border-t border-white/[0.08] pt-3">
                      {t.fields.map((f) => (
                        <li key={f} className="font-mono text-xs text-metallic-200">
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Next steps */}
          {study.nextSteps && (
            <section className="mt-16 border-t border-white/[0.1] pt-12">
              <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-steel-400">
                <Lightbulb className="h-4 w-4" /> What&apos;s next
              </p>
              <ul className="mt-5 grid gap-3 md:grid-cols-3">
                {study.nextSteps.map((s) => (
                  <li key={s} className="titanium-node rounded-xl p-4 text-sm leading-relaxed text-metallic-200">
                    {s}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Prev / next */}
          <nav
            aria-label="More projects"
            className="mt-20 grid gap-3 border-t border-white/[0.1] pt-10 sm:grid-cols-2"
          >
            <a
              href={`/projects/${prev.id}`}
              className="metallic-surface group rounded-2xl p-5 transition-all hover:-translate-y-0.5 hover:border-white/30"
            >
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-metallic-400">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" /> Previous
              </span>
              <span className="mt-2 block text-lg font-semibold text-metallic-100">{prev.title}</span>
              <span className="text-xs text-metallic-400">{prev.subtitle}</span>
            </a>
            <a
              href={`/projects/${next.id}`}
              className="metallic-surface group rounded-2xl p-5 text-right transition-all hover:-translate-y-0.5 hover:border-white/30"
            >
              <span className="flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-wider text-metallic-400">
                Next <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 block text-lg font-semibold text-metallic-100">{next.title}</span>
              <span className="text-xs text-metallic-400">{next.subtitle}</span>
            </a>
          </nav>
        </main>
        <Contact />
      </div>
    </div>
  );
}
