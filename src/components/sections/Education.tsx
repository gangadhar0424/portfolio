"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { certifications, education } from "@/lib/data";

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education & credentials"
      title="Where I've been learning, and what I've earned along the way."
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div className="relative">
            <div className="absolute left-4 top-2 h-[calc(100%-1rem)] w-px bg-linear-to-b from-accent/60 via-accent-2/30 to-transparent" />

            {education.map((item, i) => (
              <motion.div
                key={`${item.school}-${i}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="relative mb-8 grid grid-cols-[2rem_1fr] gap-6"
              >
                <div className="relative">
                  <span className="absolute left-1.5 top-3 grid h-5 w-5 place-items-center rounded-full border border-accent/40 bg-background">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                  </span>
                </div>
                <div className="rounded-3xl border border-border bg-card/40 p-6 backdrop-blur transition-colors hover:border-accent/60">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    <GraduationCap
                      size={12}
                      className="text-accent"
                    />
                    {item.period}
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                    {item.school}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                    {item.degree}
                  </p>
                  <p className="mt-3 inline-block rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-foreground">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.5 }}
            className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-accent"
          >
            Certifications
          </motion.h3>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-card/40 p-5 backdrop-blur transition-colors hover:border-accent/60"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-accent/20 to-accent-2/20 text-accent transition-colors group-hover:from-accent/40 group-hover:to-accent-2/40">
                  <Award size={16} />
                </span>
                <div>
                  <h4 className="text-sm font-medium leading-snug text-foreground">
                    {cert.name}
                  </h4>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                    {cert.issuer}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
