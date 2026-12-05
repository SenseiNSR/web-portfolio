"use client";

import { useEffect, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "capabilities", label: "Skills", href: "/#capabilities" },
  { id: "credentials", label: "Credentials", href: "/#credentials" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className="glass-surface mx-auto max-w-6xl rounded-2xl px-4 py-2.5 sm:px-6 sm:py-3"
      >
        <div className="flex items-center justify-between gap-3">
          <a
            href="/"
            className="flex shrink-0 items-center gap-2.5 text-sm font-medium tracking-tight text-metallic-100 transition-opacity hover:opacity-85"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" width={26} height={26} className="h-[26px] w-[26px]" />
            <span>{PROFILE.name}</span>
            <span className="hidden font-mono text-xs text-metallic-400 lg:inline">
              / {PROFILE.role}
            </span>
          </a>

          {/* Desktop & Tablet Navigation */}
          <div className="hidden items-center gap-0.5 md:flex lg:gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors lg:px-3 lg:text-sm ${
                    isActive
                      ? "bg-white/[0.08] text-metallic-100"
                      : "text-metallic-300 hover:bg-white/[0.05] hover:text-metallic-100"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-xs font-medium text-metallic-100 transition-colors hover:border-white/25 hover:bg-white/[0.1] lg:ml-1.5 lg:px-3 lg:text-sm"
            >
              <FileText className="h-3.5 w-3.5 text-steel-400" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-xs font-medium text-metallic-100 transition-colors hover:border-white/25 hover:bg-white/[0.1]"
            >
              <FileText className="h-3.5 w-3.5 text-steel-400" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="rounded-lg border border-white/15 bg-white/[0.04] p-1.5 text-metallic-200 transition-colors hover:bg-white/[0.08]"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="mt-3 flex flex-col gap-1 border-t border-white/[0.08] pt-3 md:hidden">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white/[0.08] text-metallic-100"
                      : "text-metallic-300 hover:bg-white/[0.05] hover:text-metallic-100"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
