"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import type { MouseEvent as ReactMouseEvent } from "react";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 20, mass: 0.5 });
  const rotateX = useTransform(sy, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(sx, [-0.5, 0.5], ["-6deg", "6deg"]);

  const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
      style={{ perspective: 1100 }}
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card/60 p-7 backdrop-blur transition-colors hover:border-accent/60"
      >
        <div
          className={cn(
            "pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-30 blur-3xl transition-opacity group-hover:opacity-60",
            "bg-linear-to-br",
            project.accent,
          )}
          aria-hidden
        />

        <div
          className="flex h-full flex-col"
          style={{ transform: "translateZ(40px)" }}
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-border bg-background/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                >
                  {cat}
                </span>
              ))}
            </div>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              aria-label={`Open ${project.title} on GitHub`}
              onClick={(e) => e.stopPropagation()}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-all hover:border-accent hover:text-foreground"
            >
              <Github size={14} />
            </a>
          </div>

          <button
            type="button"
            onClick={() => onOpen(project)}
            data-cursor="hover"
            className="text-left"
          >
            <h3 className="font-display text-xl font-medium leading-snug tracking-tight transition-colors group-hover:text-accent">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {project.short}
            </p>
          </button>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 5 && (
              <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                +{project.stack.length - 5}
              </span>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
            <button
              type="button"
              onClick={() => onOpen(project)}
              data-cursor="hover"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.15em] text-accent transition-colors hover:text-foreground"
            >
              Read more
              <ArrowUpRight size={12} />
            </button>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
