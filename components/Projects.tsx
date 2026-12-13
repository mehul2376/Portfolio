"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  X,
} from "lucide-react";
import { projects, type PortfolioProject } from "@/data/projects";

const accentStyles = {
  cyan: {
    color: "#00d2ff",
    border: "rgba(0,210,255,0.28)",
    glow: "rgba(0,210,255,0.12)",
  },
  violet: {
    color: "#a78bfa",
    border: "rgba(167,139,250,0.28)",
    glow: "rgba(167,139,250,0.12)",
  },
  blue: {
    color: "#60a5fa",
    border: "rgba(96,165,250,0.28)",
    glow: "rgba(96,165,250,0.12)",
  },
};

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (
        event.shiftKey &&
        (document.activeElement === first ||
          !dialogRef.current?.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last ||
          !dialogRef.current?.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute left-0 top-1/3 h-96 w-96 rounded-full bg-cyan-600/[0.06] blur-[160px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-0 h-80 w-80 rounded-full bg-purple-600/[0.06] blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">
            Featured <span className="text-holo">Projects</span>
          </h2>
          <div className="mx-auto mb-6 h-1 w-24 rounded-full bg-gradient-to-r from-primary via-purple-500 to-transparent" />
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            A closer look at practical AI, machine learning, and Python
            applications, with details verified against each project&apos;s
            source and documentation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const accent = accentStyles[project.accent];

            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card glass-card-hover group relative flex h-full flex-col overflow-hidden"
              >
                <div
                  className="absolute inset-x-0 top-0 h-px"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${accent.color}, transparent)`,
                  }}
                />

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div
                      className="rounded-xl p-3"
                      style={{
                        color: accent.color,
                        backgroundColor: accent.glow,
                        border: `1px solid ${accent.border}`,
                      }}
                    >
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.name} on GitHub`}
                      className="glass rounded-lg p-2 text-gray-400 transition-colors hover:border-primary/40 hover:text-white"
                    >
                      <Github size={19} aria-hidden="true" />
                    </a>
                  </div>

                  <p
                    className="mb-2 text-xs font-semibold uppercase tracking-[0.16em]"
                    style={{ color: accent.color }}
                  >
                    {project.languages.join(" · ")}
                  </p>
                  <h3 className="mb-3 text-xl font-bold leading-snug text-white transition-colors group-hover:text-primary">
                    {project.name}
                  </h3>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-gray-400">
                    {project.description}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-300"
                      >
                        {technology}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-400">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        setSelectedProject(project);
                      }}
                      className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      Project details
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </button>
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-gray-200 transition-colors hover:border-primary/50 hover:text-white"
                      >
                        Live demo
                        <ExternalLink size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-dialog-backdrop"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedProject(null);
              }
            }}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${selectedProject.slug}-title`}
              aria-describedby={`${selectedProject.slug}-tagline`}
              ref={dialogRef}
              className="glass-card relative max-h-[calc(100vh-1.5rem)] w-full max-w-3xl overflow-y-auto border border-white/10 shadow-2xl sm:max-h-[calc(100vh-3rem)]"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <div
                className="absolute inset-x-0 top-0 h-1"
                style={{
                  background: `linear-gradient(90deg, transparent, ${accentStyles[selectedProject.accent].color}, transparent)`,
                }}
              />
              <div className="p-6 sm:p-9">
                <div className="mb-8 flex items-start justify-between gap-5">
                  <div>
                    <p
                      className="mb-3 text-xs font-semibold uppercase tracking-[0.18em]"
                      style={{
                        color: accentStyles[selectedProject.accent].color,
                      }}
                    >
                      {selectedProject.languages.join(" · ")}
                    </p>
                    <h3
                      id={`${selectedProject.slug}-title`}
                      className="text-2xl font-bold text-white sm:text-3xl"
                    >
                      {selectedProject.name}
                    </h3>
                    <p
                      id={`${selectedProject.slug}-tagline`}
                      className="mt-2 text-gray-400"
                    >
                      {selectedProject.tagline}
                    </p>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="rounded-lg border border-white/10 p-2 text-gray-300 transition-colors hover:border-white/30 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <X size={20} aria-hidden="true" />
                  </button>
                </div>

                <div className="space-y-7">
                  <DetailSection title="Overview">
                    <p>{selectedProject.description}</p>
                  </DetailSection>
                  <DetailSection title="Problem it solves">
                    <p>{selectedProject.problem}</p>
                  </DetailSection>
                  <DetailSection title="How it works">
                    <ol className="list-decimal space-y-2 pl-5">
                      {selectedProject.workflow.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </DetailSection>
                  <DetailSection title="Key features">
                    <ul className="list-disc space-y-2 pl-5">
                      {selectedProject.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </DetailSection>
                  <DetailSection title="Implementation notes">
                    <ul className="list-disc space-y-2 pl-5">
                      {selectedProject.implementation.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </DetailSection>
                  <DetailSection title="Technology stack">
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-200"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </DetailSection>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                  <a
                    href={selectedProject.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-black transition-transform hover:scale-[1.02]"
                  >
                    <Github size={18} aria-hidden="true" />
                    View on GitHub
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                  {selectedProject.liveDemo && (
                    <a
                      href={selectedProject.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 font-medium text-white transition-colors hover:border-primary/50"
                    >
                      Live demo
                      <ExternalLink size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function DetailSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="mb-2 text-base font-semibold text-white">{title}</h4>
      <div className="text-sm leading-relaxed text-gray-300">{children}</div>
    </div>
  );
}
