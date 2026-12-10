"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Phase = "problem" | "goal";

function Glyph({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" aria-hidden>
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Horn() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" aria-hidden>
      <path d="M2.2 6.4h2.1L9.4 3.4v9.2L4.3 9.6H2.2V6.4z" fill="currentColor" />
      <path
        d="M10.4 5.5c.8.5 1.3 1.4 1.3 2.5s-.5 2-1.3 2.5M11.8 3.9c1.3.9 2.1 2.3 2.1 4.1s-.8 3.2-2.1 4.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ICONS = {
  overview:
    "M8 8.2a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2zM3.4 13.2c.6-2 2.4-3.1 4.6-3.1s4 1.1 4.6 3.1",
  campaigns:
    "M3 3.2h4.2v4.2H3zM8.8 3.2H13v4.2H8.8zM3 8.6h4.2V12.8H3zM8.8 8.6H13v4.2H8.8z",
  reporting: "M3.2 12.6V8.2M6.6 12.6V5.4M10 12.6V7M13.2 12.6V3.6",
  audiences:
    "M5.2 7.2a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zM10.8 6.8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM2.4 12.6c.4-1.6 1.6-2.4 2.8-2.4s2.4.8 2.8 2.4M8.6 12.6c.3-1.3 1.3-2 2.3-2s2 .7 2.3 2",
};

const COPY = {
  problem: "Through the alpha and the beta, marketing messages had a tab of its own.",
  goal: "That tab goes away. Campaigns holds ads and marketing messages. Reporting takes the metrics. The rest reaches Audiences and the other tabs.",
} as const;

function QuietRow({ label, icon }: { label: string; icon: keyof typeof ICONS }) {
  return (
    <div className="flex items-center gap-2.5 px-2.5 py-2 text-[0.8125rem] text-text">
      <Glyph d={ICONS[icon]} />
      <span>{label}</span>
    </div>
  );
}

function SpreadRow({
  label,
  icon,
  note,
  active,
  instant,
}: {
  label: string;
  icon: keyof typeof ICONS;
  note?: string;
  active: boolean;
  instant: boolean;
}) {
  return (
    <div className={`rounded-md ${active ? "bg-accent/10" : ""}`}>
      <div className="flex items-center gap-2.5 px-2.5 py-2 text-[0.8125rem] text-text">
        <Glyph d={ICONS[icon]} />
        <span className="min-w-0 flex-1">{label}</span>
        <AnimatePresence>
          {active ? (
            <motion.span
              key="horn"
              className="text-accent-text"
              initial={instant ? false : { opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.4 }}
              transition={{ duration: instant ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Horn />
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
      <AnimatePresence initial={false}>
        {active && note ? (
          <motion.p
            key="note"
            className="overflow-hidden px-3 pb-2 pl-9 text-[0.8125rem] leading-snug text-text-secondary"
            initial={instant ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: instant ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {note}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function Panel({ phase, instant }: { phase: Phase; instant: boolean }) {
  const goal = phase === "goal";

  return (
    <figure>
      <p className="mb-3 font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-accent-text">
        {goal ? "The goal" : "The problem"}
      </p>
      <div className="w-full overflow-hidden rounded-xl border border-border bg-white shadow-subtle">
        <div className="border-b border-border px-4 py-3">
          <p className="text-[0.9375rem] font-semibold tracking-[-0.02em] text-text">
            Ads Manager
          </p>
        </div>
        <div className="px-2 py-2">
          <QuietRow label="Account overview" icon="overview" />
          <SpreadRow
            label="Campaigns"
            icon="campaigns"
            note="Ads and marketing messages"
            active={goal}
            instant={instant}
          />
          <motion.div
            initial={false}
            animate={{ height: goal ? 0 : "auto", opacity: goal ? 0 : 1 }}
            transition={{ duration: instant ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
            aria-hidden={goal}
          >
            <div className="flex items-center gap-2.5 rounded-md bg-accent/15 px-2.5 py-2 text-[0.8125rem] font-medium text-accent-text">
              <Horn />
              <span>Marketing messages</span>
            </div>
          </motion.div>
          <SpreadRow
            label="Ads reporting"
            icon="reporting"
            note="Marketing message metrics"
            active={goal}
            instant={instant}
          />
          <SpreadRow label="Audiences" icon="audiences" active={goal} instant={instant} />
        </div>
      </div>
      <figcaption className="mt-3 text-[0.9375rem] leading-snug text-text-secondary">
        {COPY[phase]}
      </figcaption>
    </figure>
  );
}

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

const LOCK_QUERY = "(min-width: 1024px) and (min-height: 680px)";

type Step = { label: string; phase: Phase; bodies: ReactNode[] };

function bodiesOf(nodes: ReactNode): ReactNode[] {
  return Children.toArray(nodes).filter((part) => {
    if (typeof part === "string") return part.trim().length > 0;
    return isValidElement(part);
  });
}

function stepsFrom(children: ReactNode): Step[] {
  const blocks = Children.toArray(children).filter((child) => isValidElement(child)) as ReactElement<{
    label?: string;
    children?: ReactNode;
  }>[];
  const steps: Step[] = [];

  for (const block of blocks) {
    if (block.props.label) {
      const label = block.props.label;
      const phase: Phase = label === "The goal" ? "goal" : "problem";
      const bodies = bodiesOf(block.props.children);
      if (bodies.length) steps.push({ label, phase, bodies });
      continue;
    }

    const inner = Children.toArray(block.props.children).filter((part) =>
      isValidElement(part),
    ) as ReactElement<{ children?: ReactNode }>[];
    if (inner.length < 2) continue;
    const label = textOf(inner[0]).trim();
    const phase: Phase = label === "The goal" ? "goal" : "problem";
    const bodies = inner.slice(1);
    if (bodies.length) steps.push({ label, phase, bodies });
  }

  return steps;
}

function StepLabel({ label }: { label: string }) {
  return (
    <p className="mb-5 font-display text-[1.75rem] font-bold leading-none tracking-[-0.02em] text-text">
      {label}
    </p>
  );
}

function StepCopy({ step }: { step: Step }) {
  return (
    <div>
      <StepLabel label={step.label} />
      <div className="space-y-5">{step.bodies}</div>
    </div>
  );
}

function Flow({ steps }: { steps: Step[] }) {
  return (
    <div className="space-y-16">
      {steps.map((step) => (
        <div
          key={step.label}
          className="lg:grid lg:grid-cols-[minmax(0,1fr)_17.5rem] lg:items-start lg:gap-x-14"
        >
          <div>
            <StepLabel label={step.label} />
            <div className="space-y-5">{step.bodies}</div>
          </div>
          <div className="mt-8 lg:mt-0">
            <Panel phase={step.phase} instant />
          </div>
        </div>
      ))}
    </div>
  );
}

export function AdsNavMove({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const steps = stepsFrom(children);
  const [locked, setLocked] = useState(false);
  const [index, setIndex] = useState(0);

  useLayoutEffect(() => {
    const media = window.matchMedia(LOCK_QUERY);
    const update = () => setLocked(media.matches && !reduce);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [reduce]);

  useEffect(() => {
    const track = trackRef.current;
    if (!locked || !track) return;

    let raf = 0;
    const update = () => {
      const scrollInto = -track.getBoundingClientRect().top;
      const segment = track.offsetHeight / (steps.length + 1);
      let next = Math.floor(scrollInto / segment);
      next = Math.max(0, Math.min(steps.length - 1, next));
      setIndex(next);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [locked, steps.length]);

  if (!locked) return <Flow steps={steps} />;

  const step = steps[index] ?? steps[0];

  return (
    <div ref={trackRef} className="relative" style={{ height: `${(steps.length + 1) * 100}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center">
        <div className="grid w-full grid-cols-[minmax(0,1fr)_17.5rem] items-center gap-x-16 pt-16">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <StepCopy step={step} />
          </motion.div>
          <Panel phase={step.phase} instant={!!reduce} />
        </div>
      </div>
    </div>
  );
}
