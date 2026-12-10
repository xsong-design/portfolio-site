"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

interface SectionDividerProps {
  label: string;
  id?: string;
  inset?: boolean;
}

export default function SectionDivider({ label, id, inset = false }: SectionDividerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      id={id}
      className={`flex scroll-mt-28 items-center gap-5 my-[clamp(2rem,4vw,3rem)] [&+h2]:mt-0 [&+h3]:mt-0 ${inset ? "" : "page-pad"}`}
    >
      <span className="font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-text-muted shrink-0">
        {label}
      </span>
      <motion.div
        className="flex-1 h-px bg-border"
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
        style={{ transformOrigin: "left" }}
      />
    </div>
  );
}
