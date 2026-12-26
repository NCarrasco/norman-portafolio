"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "experiencia", label: "Experiencia" },
  { id: "casos", label: "Proyectos / Casos" },
  { id: "reconocimientos", label: "Reconocimientos" },
  { id: "contacto", label: "Contacto" },
] as const;

export function SidebarNav({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const [activeId, setActiveId] = useState<string>("sobre-mi");

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-15% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    function handleBottomCheck() {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveId(SECTIONS[SECTIONS.length - 1].id);
      }
    }

    window.addEventListener("scroll", handleBottomCheck, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleBottomCheck);
    };
  }, []);

  if (variant === "mobile") {
    return (
      <nav
        aria-label="Navegación móvil"
        className="sticky top-0 z-20 -mx-6 mb-6 border-y border-[var(--border)] bg-[var(--bg)]/95 px-6 py-2.5 backdrop-blur-sm md:-mx-12 md:px-12 lg:hidden"
      >
        <ul className="no-scrollbar flex flex-nowrap items-center gap-5 overflow-x-auto">
          {SECTIONS.map((section) => {
            const isActive = activeId === section.id;
            return (
              <li key={section.id} className="shrink-0">
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveId(section.id)}
                  className={`inline-block whitespace-nowrap py-1 text-xs font-medium transition-colors ${
                    isActive
                      ? "border-b-2 border-[var(--accent-text)] text-[var(--accent-text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {section.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav aria-label="Secciones del portafolio" className="hidden lg:block">
      <ul className="space-y-3">
        {SECTIONS.map((section) => {
          const isActive = activeId === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(section.id)}
                className="group inline-flex items-center gap-3 py-1 text-xs font-medium tracking-wide transition-colors"
              >
                <span
                  className={`h-px transition-all duration-200 ${
                    isActive
                      ? "w-10 bg-[var(--accent-text)]"
                      : "w-5 bg-[var(--border-hover)] group-hover:w-8 group-hover:bg-[var(--text-muted)]"
                  }`}
                />
                <span
                  className={
                    isActive
                      ? "font-semibold text-[var(--accent-text)] underline decoration-[var(--accent-text)]/40 underline-offset-4"
                      : "text-[var(--text-muted)] group-hover:text-[var(--text)]"
                  }
                >
                  {section.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
