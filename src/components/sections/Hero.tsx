"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { profile } from "@/lib/data";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  { ssr: false, loading: () => null },
);

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-svh w-full items-center justify-center overflow-hidden pt-24 pb-24 sm:pt-28"
    >
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
      <div className="absolute inset-0 opacity-60" aria-hidden>
        <HeroScene />
      </div>
      <div
        className="absolute inset-0 bg-linear-to-b from-background/30 via-transparent to-background"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-1.5 text-xs font-medium backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-muted-foreground">
            Available for opportunities · {profile.location}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-[clamp(3rem,6.5vw,5.5rem)]"
        >
          <span className="block">Hi, I&apos;m</span>
          <span className="gradient-text mt-1 block">Gangadhara Reddy.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.25em] text-muted-foreground sm:text-base"
        >
          <Sparkles size={14} className="text-accent" />
          {profile.role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {profile.tagline} I work on retrieval-augmented LLM systems,
          deep-learning pipelines, and full-stack AI products end-to-end.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <MagneticButton
            href="#projects"
            className="bg-linear-to-r from-accent to-accent-2 text-white shadow-lg shadow-accent/30 hover:shadow-accent/50"
          >
            View Projects
            <ArrowDown size={16} />
          </MagneticButton>

          <MagneticButton
            href={profile.resumeUrl}
            download
            className="border border-border bg-card/60 backdrop-blur hover:border-accent"
          >
            <Download size={16} />
            Resume
          </MagneticButton>

          <MagneticButton
            href="#contact"
            className="border border-border bg-card/60 backdrop-blur hover:border-accent"
          >
            <Mail size={16} />
            Contact
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground"
        >
          <span>Scroll</span>
          <span className="block h-8 w-px bg-linear-to-b from-accent to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
