"use client";

import { m, useReducedMotion } from "framer-motion";
import { Award, ExternalLink, GraduationCap, Sparkles, Trophy } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  INTERESTS,
} from "@/data/portfolio";

function Row({
  icon,
  label,
  delay,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  delay: number;
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <m.div
      initial={prefersReducedMotion ? false : { opacity: 0.9, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className="grid gap-4 py-8 first:pt-2 last:pb-2 md:grid-cols-[220px_1fr] md:gap-10"
    >
      <div className="flex items-center gap-2.5 self-start text-steel-400">
        {icon}
        <span className="font-mono text-xs uppercase tracking-wider">
          {label}
        </span>
      </div>
      {children}
    </m.div>
  );
}

export function Credentials() {
  return (
    <section
      id="credentials"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10 border-b border-white/[0.08] pb-6">
        <p className="font-mono text-xs uppercase tracking-widest text-steel-400">
          Background
        </p>
        <h2 className="metallic-text mt-2 text-2xl font-semibold tracking-tight sm:text-4xl">
          Education, Certifications &amp; Milestones
        </h2>
      </div>

      <div className="divide-y divide-white/[0.08]">
        <Row icon={<GraduationCap className="h-4 w-4" />} label="Education" delay={0}>
          <ol className="space-y-6">
            {EDUCATION.map((item) => (
              <li key={item.degree} className="space-y-1.5">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-lg font-semibold text-metallic-100">
                    {item.institution}
                  </h3>
                  <span className="font-mono text-xs text-metallic-400">
                    {item.timeline}
                  </span>
                </div>
                <p className="text-sm text-metallic-200">{item.degree}</p>
                {item.note && (
                  <p className="text-xs leading-relaxed text-metallic-400">
                    {item.note}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </Row>

        <Row icon={<Award className="h-4 w-4" />} label="Certifications" delay={0.05}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => {
              const body = (
                <>
                  <p className="text-sm font-medium leading-snug text-metallic-100">
                    {cert.title}
                  </p>
                  <p className="mt-1.5 flex items-center justify-between gap-2 font-mono text-xs text-metallic-400">
                    <span>{cert.issuer}</span>
                    {cert.url && (
                      <span className="inline-flex items-center gap-1 text-steel-400">
                        Verify <ExternalLink className="h-3 w-3" />
                      </span>
                    )}
                  </p>
                </>
              );
              return (
                <li key={cert.title}>
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="metallic-surface block h-full rounded-xl p-4 transition-all hover:-translate-y-0.5 hover:border-white/30"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="metallic-surface h-full rounded-xl p-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Row>

        <Row icon={<Trophy className="h-4 w-4" />} label="Achievements" delay={0.1}>
          <ul className="space-y-3">
            {ACHIEVEMENTS.map((item) => (
              <li
                key={item}
                className="border-l border-white/15 pl-4 text-sm leading-relaxed text-metallic-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </Row>

        <Row icon={<Sparkles className="h-4 w-4" />} label="Interests" delay={0.15}>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((item) => (
              <span
                key={item}
                className="titanium-node rounded-lg px-3 py-1.5 font-mono text-xs text-metallic-200"
              >
                {item}
              </span>
            ))}
          </div>
        </Row>
      </div>
    </section>
  );
}
