"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I'm putting these skills to work right now."
    >
      <div className="relative">
        <div className="absolute left-4 top-0 h-full w-px bg-linear-to-b from-accent/60 via-accent-2/30 to-transparent md:left-1/2" />

        {experience.map((item, i) => (
          <motion.div
            key={item.role}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="relative mb-10 grid grid-cols-[2rem_1fr] gap-6 md:grid-cols-2 md:gap-12"
          >
            <div className="relative md:order-1 md:pl-12">
              <div className="absolute left-1.5 top-2 h-3 w-3 rounded-full bg-accent ring-4 ring-accent/20 md:left-[-1.6rem]" />
              <div className="rounded-3xl border border-border bg-card/40 p-7 backdrop-blur">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs">
                  <Briefcase size={12} className="text-accent" />
                  {item.location}
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-tight">
                  {item.role}
                </h3>
                <p className="mt-1 text-muted-foreground">
                  {item.company} ·{" "}
                  <span className="font-mono text-xs uppercase tracking-[0.15em]">
                    {item.period}
                  </span>
                </p>
                <ul className="mt-5 space-y-3">
                  {item.bullets.map((bullet, bi) => (
                    <li
                      key={bi}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="hidden md:block" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
