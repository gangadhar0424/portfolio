"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { Section } from "@/components/ui/Section";
import { profile, orbitSkills } from "@/lib/data";

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

const SkillSphere = dynamic(
  () => import("@/components/three/SkillSphere").then((m) => m.SkillSphere),
  { ssr: false, loading: () => null },
);

function TiltPhoto() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 200, damping: 20, mass: 0.5 });
  const rotateX = useTransform(sy, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(sx, [-0.5, 0.5], ["-10deg", "10deg"]);
  const [imgFailed, setImgFailed] = useState(false);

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
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative aspect-square w-full max-w-md"
    >
      <div className="absolute -inset-4 rounded-3xl bg-linear-to-br from-accent/30 via-accent-2/20 to-transparent blur-2xl" />
      <div
        className="relative h-full w-full overflow-hidden rounded-3xl border border-border bg-card"
        style={{ transform: "translateZ(60px)" }}
      >
        {imgFailed ? (
          <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-accent/30 via-accent-2/25 to-card">
            <span
              className="gradient-text font-display text-[28vw] font-semibold tracking-tight sm:text-[14rem]"
              aria-hidden
            >
              {getInitials(profile.name)}
            </span>
            <span className="sr-only">{profile.name}</span>
          </div>
        ) : (
          <Image
            src={profile.photoUrl}
            alt={`Photo of ${profile.name}`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover"
            onError={() => setImgFailed(true)}
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/40 via-transparent to-transparent" />
      </div>
      <div
        className="absolute -bottom-4 -right-4 flex flex-col gap-1 rounded-2xl border border-border bg-card/90 p-4 backdrop-blur-md"
        style={{ transform: "translateZ(80px)" }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Currently
        </span>
        <span className="text-sm font-medium">AIML Intern · SRIA Infotech</span>
      </div>
    </motion.div>
  );
}

const stats = [
  { label: "CGPA", value: "8.39" },
  { label: "Projects shipped", value: "9+" },
  { label: "AI focus areas", value: "5" },
  { label: "Years coding", value: "4" },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title="Engineer building production systems across large language models, deep learning, and full-stack web."
    >
      <div className="grid gap-12 md:grid-cols-12 md:items-start">
        <div className="md:col-span-5 lg:col-span-4">
          <div style={{ perspective: 1200 }}>
            <TiltPhoto />
          </div>

          <div className="mt-10 hidden h-72 w-full md:block">
            <SkillSphere skills={[...orbitSkills]} />
          </div>
        </div>

        <div className="md:col-span-7 lg:col-span-8">
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.bio.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-2xl border border-border bg-card/40 p-4 backdrop-blur"
              >
                <div className="font-display text-3xl font-semibold tracking-tight">
                  <span className="gradient-text">{stat.value}</span>
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 h-72 w-full md:hidden">
            <SkillSphere skills={[...orbitSkills]} />
          </div>
        </div>
      </div>
    </Section>
  );
}
