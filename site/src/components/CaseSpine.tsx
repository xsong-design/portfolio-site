"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const items = [
  { id: "program", label: "Project" },
  { id: "budget", label: "Budget" },
  { id: "reporting", label: "Reporting" },
];

const SPRING = { type: "spring" as const, stiffness: 420, damping: 28, mass: 0.7 };

export function CaseSpine() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [drift, setDrift] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);
    if (!sections.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const read = window.scrollY + window.innerHeight * 0.34;
      const tops = sections.map(
        (section) => section.getBoundingClientRect().top + window.scrollY,
      );
      const first = sections[0].getBoundingClientRect();
      const last = sections[sections.length - 1].getBoundingClientRect();
      setVisible(first.top < window.innerHeight * 0.72 && last.bottom > 96);

      let index = 0;
      for (let i = 0; i < tops.length; i++) {
        if (read >= tops[i]) index = i;
      }
      let local = 1;
      if (index < tops.length - 1) {
        const span = tops[index + 1] - tops[index];
        local = span > 0 ? Math.min(1, Math.max(0, (read - tops[index]) / span)) : 0;
      }
      setActive(index);
      setDrift(reduce ? 0 : (local - 0.5) * 8);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduce]);

  const stops = Math.max(items.length - 1, 1);
  const top = `calc(${active / stops} * (100% - 1.5rem) + 0.5rem)`;

  return (
    <nav
      aria-label="In this case"
      className="pointer-events-none fixed right-[max(0.75rem,calc(var(--page-pad)-0.25rem))] top-1/2 z-30 -translate-y-1/2"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.3s",
      }}
    >
      <ol className="relative flex h-36 flex-col justify-between">
        <span
          aria-hidden
          className="absolute bottom-3 left-1/2 top-3 w-px -translate-x-1/2 bg-accent/35"
        />
        {items.map((item, i) => {
          const on = i === active;
          return (
            <li key={item.id} className="relative flex items-center justify-center">
              <a
                href={`#${item.id}`}
                aria-current={on ? "true" : undefined}
                className="pointer-events-auto group relative flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={`font-display absolute right-7 italic whitespace-nowrap text-[0.6875rem] tracking-[0.01em] text-text-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-sm:hidden ${
                    on ? "hidden" : ""
                  }`}
                >
                  {item.label}
                </span>
                <span
                  aria-hidden
                  className="block h-1.5 w-1.5 rounded-full bg-accent/35"
                />
                <span className="sr-only">{item.label}</span>
              </a>
            </li>
          );
        })}
        <motion.span
          aria-hidden
          className="absolute left-1/2 z-10 -translate-x-1/2"
          initial={false}
          animate={{ top }}
          transition={reduce ? { duration: 0 } : SPRING}
        >
          <span className="block" style={{ transform: `translateY(${drift}px)` }}>
            <motion.span
              key={active}
              className="block h-2 w-2 rounded-full bg-accent"
              initial={reduce ? false : { scale: 1.7 }}
              animate={{ scale: 1 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 500, damping: 16 }
              }
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 font-display text-[0.6875rem] italic tracking-[0.01em] whitespace-nowrap text-accent-text max-sm:hidden">
              {items[active].label}
            </span>
          </span>
        </motion.span>
      </ol>
    </nav>
  );
}
