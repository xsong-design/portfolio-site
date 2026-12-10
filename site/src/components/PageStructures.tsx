"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

const sheets = [
  {
    id: "high",
    label: "High consideration",
    src: "/images/work/page-structure-high.jpg",
    alt: "Page structure for high consideration search. Stacks for a broad rug search and a narrow television search, for a new shopper and a returning one.",
  },
  {
    id: "low",
    label: "Low and mid",
    src: "/images/work/page-structure-low.jpg",
    alt: "Page structure for low and mid consideration search. Stacks for battery searches, from broad to narrow, for a new shopper and a returning one.",
  },
];

export function PageStructures() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sheet = sheets[index];

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % sheets.length);
    }, 4800);
    return () => window.clearTimeout(timer);
  }, [reduce, paused, index]);

  return (
    <div
      className="my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-10">
        <div className="max-w-[14rem]">
          <p className="font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
            A layout for every search we test the modules on.
          </p>
          <div className="mt-5 flex flex-col items-start gap-2" role="tablist" aria-label="Page structures">
          {sheets.map((item, itemIndex) => {
            const selected = itemIndex === index;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`page-structure-tab-${item.id}`}
                aria-selected={selected}
                aria-controls="page-structure-panel"
                className={`rounded-full border px-3 py-1 text-left font-mono text-[0.5625rem] font-medium uppercase tracking-[0.14em] ${
                  selected
                    ? "border-[#C6E3BE] bg-[#C6E3BE] text-[#1F261F]"
                    : "border-[#C6E3BE]/40 text-[#C8C8C2] hover:border-[#C6E3BE]"
                }`}
                onClick={() => setIndex(itemIndex)}
              >
                {item.label}
              </button>
            );
          })}
          </div>
        </div>
        <div className="flex justify-end">
          <div
            id="page-structure-panel"
            role="tabpanel"
            aria-labelledby={`page-structure-tab-${sheet.id}`}
            className="relative aspect-[1024/621] w-full max-w-[36rem] overflow-hidden rounded-2xl bg-[#FBFBFB]"
          >
            {sheets.map((item, itemIndex) => {
              const selected = itemIndex === index;
              return (
                <motion.img
                  key={item.src}
                  src={item.src}
                  alt={selected ? item.alt : ""}
                  aria-hidden={!selected}
                  className="absolute inset-0 h-full w-full object-contain"
                  initial={false}
                  animate={{ opacity: selected ? 1 : 0 }}
                  transition={{ duration: reduce ? 0 : 0.8, ease }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
