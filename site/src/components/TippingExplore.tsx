"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LineMark } from "@/components/VisualStage";

const ease = [0.22, 1, 0.36, 1] as const;

type Chip = { label: string; selected?: boolean };

type Option = {
  kicker: string;
  line: string;
  amount: string;
  chips: Chip[];
};

const pillars: {
  id: string;
  label: string;
  question: string;
  options: [Option, Option];
}[] = [
  {
    id: "preselected",
    label: "Pre-selected",
    question: "Start with an amount, or leave it empty.",
    options: [
      {
        kicker: "Pre-selected",
        line: "The middle amount is already on.",
        amount: "$4.00",
        chips: [
          { label: "$2" },
          { label: "$4", selected: true },
          { label: "$6" },
          { label: "Custom" },
        ],
      },
      {
        kicker: "Empty",
        line: "Nothing is selected.",
        amount: "$0.00",
        chips: [{ label: "$2" }, { label: "$4" }, { label: "$6" }, { label: "Custom" }],
      },
    ],
  },
  {
    id: "amount",
    label: "Dollars or percent",
    question: "Dollar amounts, or a percentage of the cart.",
    options: [
      {
        kicker: "Dollars",
        line: "Set amounts.",
        amount: "$4.00",
        chips: [
          { label: "$2" },
          { label: "$4", selected: true },
          { label: "$6" },
          { label: "Custom" },
        ],
      },
      {
        kicker: "Percentage",
        line: "A share of the cart.",
        amount: "$7.42",
        chips: [
          { label: "5%" },
          { label: "10%" },
          { label: "15%", selected: true },
          { label: "20%" },
          { label: "Custom" },
        ],
      },
    ],
  },
  {
    id: "clear",
    label: "Clearing the tip",
    question: "Not now in the row, or zero inside Custom.",
    options: [
      {
        kicker: "Not now",
        line: "A button in the row.",
        amount: "$4.00",
        chips: [
          { label: "$2" },
          { label: "$4", selected: true },
          { label: "$6" },
          { label: "Not now" },
        ],
      },
      {
        kicker: "Custom",
        line: "Zero sits inside Custom.",
        amount: "$4.00",
        chips: [
          { label: "$2" },
          { label: "$4", selected: true },
          { label: "$6" },
          { label: "Custom" },
        ],
      },
    ],
  },
];

function Chip({ label, selected }: Chip) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-md px-2 py-1.5 text-center font-mono text-[0.6875rem] font-medium leading-none tracking-tight ${
        selected ? "bg-[#C6E3BE] text-[#243024]" : "border border-[#C8C8C2]/40 text-[#E7E4DC]"
      }`}
    >
      {label}
      {selected ? <span className="sr-only">, selected</span> : null}
    </span>
  );
}

function Module({ option }: { option: Option }) {
  return (
    <div>
      <p className="font-mono text-[0.5625rem] font-medium tracking-[0.14em] uppercase text-[#C6E3BE]">
        {option.kicker}
      </p>
      <p className="mt-1 mb-3 font-display text-[0.8125rem] font-semibold leading-snug text-[#E7E4DC]">
        {option.line}
      </p>
      <div className="rounded-lg border border-[#C8C8C2]/35 px-2.5 py-2.5">
        <div className="flex items-start justify-between gap-2">
          <p className="font-display text-[0.75rem] font-semibold leading-tight text-[#E7E4DC]">Store delivery tip</p>
          <p className="shrink-0 font-mono text-[0.5rem] font-medium tracking-[0.08em] uppercase text-[#C8C8C2]/75">
            Optional
          </p>
        </div>
        <p className="mt-2.5 font-display text-[0.875rem] font-semibold leading-none text-[#E7E4DC]">{option.amount}</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {option.chips.map((chip) => (
            <Chip key={chip.label} {...chip} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function TippingExplore() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const pillar = pillars[index];

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % pillars.length);
    }, 4800);
    return () => window.clearTimeout(timer);
  }, [reduce, paused, index]);

  const go = (next: number) => {
    setPaused(true);
    setIndex((next + pillars.length) % pillars.length);
  };

  return (
    <div
      id="tip-explore"
      className="my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-10">
        <div className="max-w-[15rem]">
          <p className="font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
            Exploring the <LineMark>structure</LineMark> of the module.
          </p>
          <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Module explorations">
            {pillars.map((item, itemIndex) => {
              const selected = itemIndex === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tip-explore-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="tip-explore-panel"
                  className={`rounded-full border px-3 py-1 text-left font-mono text-[0.5625rem] font-medium uppercase tracking-[0.14em] ${
                    selected
                      ? "border-[#C6E3BE] bg-[#C6E3BE] text-[#1F261F]"
                      : "border-[#C6E3BE]/40 text-[#C8C8C2] hover:border-[#C6E3BE]"
                  }`}
                  onClick={() => go(itemIndex)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
        <div
          id="tip-explore-panel"
          role="tabpanel"
          aria-labelledby={`tip-explore-tab-${pillar.id}`}
          aria-roledescription="carousel"
          aria-label={pillar.question}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pillar.id}
              initial={reduce ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: -24 }}
              transition={{ duration: reduce ? 0 : 0.45, ease }}
            >
              <p className="mb-5 font-display text-[1.0625rem] font-semibold leading-snug tracking-[-0.02em] text-[#E7E4DC]">
                {pillar.question}
              </p>
              <div className="grid grid-cols-2 gap-3 sm:gap-6">
                {pillar.options.map((option) => (
                  <Module key={option.kicker} option={option} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-5 flex items-center justify-between gap-4">
            <p className="font-mono text-[0.5625rem] font-medium tracking-[0.14em] uppercase text-[#C6E3BE]">
              {index + 1} / {pillars.length}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded-full border border-[#C6E3BE]/40 px-3 py-1 font-mono text-[0.5625rem] font-medium tracking-[0.14em] uppercase text-[#C8C8C2] hover:border-[#C6E3BE]"
                onClick={() => go(index - 1)}
              >
                Prev
              </button>
              <button
                type="button"
                className="rounded-full border border-[#C6E3BE]/40 px-3 py-1 font-mono text-[0.5625rem] font-medium tracking-[0.14em] uppercase text-[#C8C8C2] hover:border-[#C6E3BE]"
                onClick={() => go(index + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
