"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { useEffect, useMemo, useState } from "react";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { projects, type Project, type ProjectCategory } from "@/lib/data";
import { cn } from "@/lib/utils";

const FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "LLM",
  "Prompt Engineering",
  "RAG",
  "Multi-Agent",
  "Automation",
  "Deep Learning",
  "Computer Vision",
  "Full-Stack",
  "Frontend",
];

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.categories.includes(filter));
  }, [filter]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Things I've shipped end-to-end."
      subtitle="A mix of multi-agent LLM products, RAG pipelines, prompt-engineered workflows, deep-learning systems, and full-stack platforms — from production internships to capstone-grade builds."
    >
      <div className="mb-10 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const isActive = filter === f;
          return (
            <button
              key={f}
              type="button"
              data-cursor="hover"
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors",
                isActive
                  ? "border-transparent bg-linear-to-r from-accent to-accent-2 text-white shadow-md shadow-accent/30"
                  : "border-border bg-card/40 text-muted-foreground hover:border-accent hover:text-foreground",
              )}
            >
              {f}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.35, delay: (i % 6) * 0.04 }}
              className="h-full"
            >
              <ProjectCard project={project} index={i} onOpen={setActive} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-sm text-muted-foreground">
          No projects match this filter yet.
        </p>
      )}

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            data-lenis-prevent
            className="fixed inset-0 z-80 flex items-end justify-center bg-black/60 px-4 pb-4 pt-8 backdrop-blur-md sm:items-center sm:p-6"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
            >
              <div
                className={cn(
                  "pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-linear-to-br opacity-40 blur-3xl",
                  active.accent,
                )}
                aria-hidden
              />

              <button
                type="button"
                aria-label="Close"
                onClick={() => setActive(null)}
                data-cursor="hover"
                className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-border bg-background/70 text-muted-foreground backdrop-blur transition-colors hover:border-accent hover:text-foreground"
              >
                <X size={16} />
              </button>

              <div className="max-h-[88vh] overflow-y-auto p-7 sm:p-10">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {active.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border border-border bg-background/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                    >
                      {cat}
                    </span>
                  ))}
                </div>

                <h3 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  {active.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {active.description}
                </p>

                <div className="mt-8">
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Problem
                  </h4>
                  <p className="text-sm leading-relaxed text-foreground">
                    {active.problem}
                  </p>
                </div>

                <div className="mt-8">
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Approach
                  </h4>
                  <p className="text-sm leading-relaxed text-foreground">
                    {active.approach}
                  </p>
                </div>

                <div className="mt-8">
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Features
                  </h4>
                  <ul className="space-y-2.5">
                    {active.features.map((f, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-sm leading-relaxed text-foreground"
                      >
                        <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Workflows
                  </h4>
                  <div className="space-y-6">
                    {active.workflows.map((w, i) => (
                      <div
                        key={i}
                        className="rounded-2xl border border-border bg-background/40 p-5"
                      >
                        <h5 className="mb-3 text-sm font-semibold text-foreground">
                          {w.name}
                        </h5>
                        <ol className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                          {w.steps.map((step, j) => (
                            <li key={j} className="flex gap-3">
                              <span className="font-mono text-[11px] text-accent shrink-0 w-5 mt-0.5">
                                {String(j + 1).padStart(2, "0")}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Highlights
                  </h4>
                  <ul className="space-y-3">
                    {active.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-sm leading-relaxed text-foreground"
                      >
                        <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {active.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-6">
                  <a
                    href={active.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-accent/30 transition-shadow hover:shadow-accent/50"
                  >
                    <Github size={14} />
                    View on GitHub
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
