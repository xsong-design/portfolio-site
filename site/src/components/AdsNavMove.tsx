"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LineMark } from "@/components/VisualStage";

type Phase = "problem" | "goal";

function BoxRow({
  label,
  note,
  active,
  instant,
}: {
  label: string;
  note?: string;
  active: boolean;
  instant: boolean;
}) {
  return (
    <div className={`rounded-md border px-2.5 py-2 ${active ? "border-[#C6E3BE] bg-[#C6E3BE]/10" : "border-[#C8C8C2]/35"}`}>
      <p className="font-display text-[0.8125rem] font-semibold leading-snug text-[#E7E4DC]">{label}</p>
      <AnimatePresence initial={false}>
        {active && note ? (
          <motion.p
            key="note"
            className="overflow-hidden pt-1 text-[0.75rem] leading-snug text-[#C8C8C2]"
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
      <p className="mb-3 font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-[#C6E3BE]">
        {goal ? "The goal" : "The problem"}
      </p>
      <div className="flex w-full flex-col gap-1.5 rounded-xl border border-[#C8C8C2]/25 bg-[#243024] p-2.5">
        <p className="px-1 font-mono text-[0.5rem] font-medium uppercase tracking-[0.14em] text-[#C6E3BE]">
          Ads Manager
        </p>
        <BoxRow label="Account overview" active={false} instant={instant} />
        <BoxRow
          label="Campaigns"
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
          <div className="rounded-md border border-[#C6E3BE] bg-[#C6E3BE]/10 px-2.5 py-2">
            <p className="font-display text-[0.8125rem] font-semibold leading-snug text-[#E7E4DC]">
              Marketing messages
            </p>
          </div>
        </motion.div>
        <BoxRow
          label="Ads reporting"
          note="Ads and marketing message metrics"
          active={goal}
          instant={instant}
        />
        <BoxRow
          label="Audiences"
          note="Ads audience and marketing messages subscriber base"
          active={goal}
          instant={instant}
        />
      </div>
    </figure>
  );
}

function HeldPanel({ phase, instant }: { phase: Phase; instant: boolean }) {
  return (
    <div className="grid">
      {(["problem", "goal"] as const).map((item) => {
        const on = phase === item;
        return (
          <div
            key={item}
            className={`col-start-1 row-start-1 ${
              on ? "opacity-100" : "pointer-events-none opacity-0"
            } ${instant ? "" : "transition-opacity duration-300"}`}
            aria-hidden={!on}
          >
            <Panel phase={item} instant />
          </div>
        );
      })}
    </div>
  );
}
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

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
    if (inner.length >= 2) {
      const label = textOf(inner[0]).trim();
      const phase: Phase = label === "The goal" ? "goal" : "problem";
      const bodies = inner.slice(1);
      if (bodies.length) steps.push({ label, phase, bodies });
      continue;
    }

    steps.push({ label: "", phase: "problem", bodies: [block] });
  }

  return steps;
}

function StepCopy({ step }: { step: Step }) {
  return (
    <div>
      {step.label ? (
        <h3 className="mb-4 mt-0 font-display text-[1.25rem] font-semibold tracking-[-0.01em] text-text">
          {step.label}
        </h3>
      ) : null}
      <div className="space-y-5">{step.bodies}</div>
    </div>
  );
}

export function AdsNavMove({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const steps = stepsFrom(children);
  const [phase, setPhase] = useState<Phase>("problem");
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPlaying(entry.isIntersecting),
      { threshold: 0.45 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduce]);

  useEffect(() => {
    if (!playing || paused || reduce) return;
    const id = window.setInterval(() => {
      setPhase((current) => (current === "problem" ? "goal" : "problem"));
    }, 2800);
    return () => window.clearInterval(id);
  }, [playing, paused, reduce]);

  return (
    <div className="my-10">
      <div
        ref={stageRef}
        className="overflow-hidden rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
        }}
      >
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-12">
          <div className="max-w-[16rem]">
            <p className="font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
              Marketing messages <LineMark>integrate into ads</LineMark>.
            </p>
            <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Problem and goal">
              {(["problem", "goal"] as const).map((item) => {
                const selected = phase === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    id={`ads-nav-${item}`}
                    aria-selected={selected}
                    aria-controls="ads-nav-panel"
                    className={`rounded-full border px-3 py-1 font-mono text-[0.5625rem] font-medium uppercase tracking-[0.14em] ${
                      selected
                        ? "border-[#C6E3BE] bg-[#C6E3BE] text-[#1F261F]"
                        : "border-[#C6E3BE]/40 text-[#C8C8C2] hover:border-[#C6E3BE]"
                    }`}
                    onClick={() => {
                      setPaused(true);
                      setPhase(item);
                    }}
                  >
                    {item === "problem" ? "Problem" : "Goal"}
                  </button>
                );
              })}
            </div>
          </div>
          <div
            id="ads-nav-panel"
            role="tabpanel"
            aria-labelledby={`ads-nav-${phase}`}
            className="w-full max-w-[22rem] justify-self-center lg:justify-self-end"
          >
            <HeldPanel phase={phase} instant={!!reduce} />
          </div>
        </div>
      </div>
      <div className="mt-10 space-y-10">
        {steps.map((step) => (
          <StepCopy key={step.label} step={step} />
        ))}
      </div>
    </div>
  );
}
