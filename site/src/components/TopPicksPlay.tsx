"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LineMark } from "@/components/VisualStage";

const HOME = "/images/work/search-aa-home.png";
const TYPE = "/images/work/search-aa-type.png";
const PICKS = "/images/work/search-aa-picks-a.png";

type Phase = "home" | "search" | "results";

const STEPS: { phase: Phase; ms: number }[] = [
  { phase: "home", ms: 1600 },
  { phase: "search", ms: 1800 },
  { phase: "results", ms: 2800 },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function TopPicksPlay({ stage = false }: { stage?: boolean }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(reduce ? "results" : "home");

  useEffect(() => {
    if (reduce) return;
    let index = 0;
    let timer = 0;
    const tick = () => {
      const step = STEPS[index % STEPS.length];
      setPhase(step.phase);
      index += 1;
      timer = window.setTimeout(tick, step.ms);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [reduce]);

  const onSearch = phase === "search";
  const onResults = phase === "results";

  return (
    <div className={stage ? "w-[min(15.75rem,calc(52%-0.4rem))] shrink-0" : "flex justify-center lg:justify-end"}>
      <div
        role="img"
        aria-label="Search for AA batteries on Walmart. The results open with Top Picks: top selling and highest rated, above the rest of the results."
        className={`relative aspect-[472/1024] overflow-hidden bg-white shadow-[0_18px_40px_rgba(0,0,0,0.32)] ${stage ? "w-full rounded-[1.42rem]" : "w-[min(100%,15rem)] rounded-[1.35rem]"}`}
      >
            <img src={HOME} alt="" className="absolute inset-0 h-full w-full" />
            <motion.img
              src={TYPE}
              alt=""
              className="absolute inset-0 h-full w-full"
              animate={{
                opacity: onSearch ? 1 : 0,
                y: onSearch ? "0%" : "8%",
              }}
              transition={{ duration: reduce ? 0 : 0.45, ease }}
            />
            <motion.img
              src={PICKS}
              alt=""
              className="absolute inset-0 h-full w-full"
              animate={{ opacity: onResults ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.4, ease }}
            />
      </div>
    </div>
  );
}

export function TopPicksPair() {
  return (
    <div className="my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-10">
        <p className="max-w-[14rem] font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
          A <LineMark>battery</LineMark> search, then a <LineMark>television</LineMark> search.
        </p>
        <div className="flex items-center justify-end gap-4 sm:gap-6">
          <TopPicksPlay stage />
          <img
            src="/images/work/search-tvs.png"
            alt="Walmart search for televisions. Top Picks uses words like best color and best picture instead of specs."
            className="w-[min(14rem,calc(46%-0.4rem))] shrink-0 rounded-[1.26rem] shadow-[0_18px_40px_rgba(0,0,0,0.32)]"
          />
        </div>
      </div>
    </div>
  );
}
