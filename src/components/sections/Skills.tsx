"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Section } from "@/components/ui/Section";
import { skills } from "@/lib/data";

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-foreground">{name}</span>
        <span className="font-mono text-xs text-muted-foreground">
          {level}%
        </span>
      </div>
      <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-accent to-accent-2"
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools I reach for, day to day."
      subtitle="A breakdown of where I'm strong today and what I'm actively investing in."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((cat, ci) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.5, delay: ci * 0.08 }}
            className="group relative overflow-hidden rounded-3xl border border-border bg-card/40 p-7 backdrop-blur transition-colors hover:border-accent/60"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl transition-opacity group-hover:bg-accent/20" />
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-display text-xl font-medium tracking-tight">
                {cat.name}
              </h3>
              <span className="font-mono text-xs text-muted-foreground">
                0{ci + 1}
              </span>
            </div>
            <div className="space-y-4">
              {cat.items.map((item, i) => (
                <SkillBar
                  key={item.name}
                  name={item.name}
                  level={item.level}
                  delay={i * 0.06}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
