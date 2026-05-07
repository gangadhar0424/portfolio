"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  splitBy?: "word" | "char";
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export function AnimatedText({
  text,
  className,
  delay = 0,
  splitBy = "word",
  as: Tag = "p",
}: AnimatedTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  const tokens =
    splitBy === "char" ? Array.from(text) : text.split(/(\s+)/);

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: splitBy === "char" ? 0.018 : 0.04,
      },
    },
  };

  const child: Variants = {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 16,
        stiffness: 110,
        mass: 0.6,
      },
    },
  };

  return (
    <div ref={ref} className={cn("inline-block", className)}>
      <motion.span
        variants={container}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        aria-label={text}
        className="inline-block"
      >
        {tokens.map((token, i) =>
          /^\s+$/.test(token) ? (
            <span key={i} aria-hidden>
              {token}
            </span>
          ) : (
            <span
              key={i}
              className="inline-block overflow-hidden align-bottom"
              aria-hidden
            >
              <motion.span
                variants={child}
                className="inline-block"
                style={{ willChange: "transform" }}
              >
                {token}
              </motion.span>
            </span>
          ),
        )}
      </motion.span>
      {/* keep semantic tag for SR */}
      <Tag className="sr-only">{text}</Tag>
    </div>
  );
}
