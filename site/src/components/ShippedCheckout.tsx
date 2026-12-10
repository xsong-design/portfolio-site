"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { LineMark } from "@/components/VisualStage";

const SRC = "/images/work/tipping-review-order.png?v=5";
const SRC_W = 1875;
const SRC_H = 9740;
const HEADER = 472;
const FOOTER_START = 9296;
const WINDOW = Math.round((SRC_W * 812) / 375);
const FOOTER = SRC_H - FOOTER_START;
// The hairline above Subtotal, then a little white, above the disclaimer.
const HAIR_Y = 7639;
const HAIR_H = 7;
const EXTRA = 40;
const CHROME = FOOTER + EXTRA + HAIR_H;
const MID = WINDOW - HEADER - CHROME;
const SCROLL = FOOTER_START - HEADER - (WINDOW - HEADER - FOOTER);

const ROLL = 5200;
const HOLD = 1800;
const RESET = 700;

function easeOut(t: number) {
  return 1 - (1 - t) ** 3;
}

function Slice({
  top,
  height,
  shift,
}: {
  top: string;
  height: string;
  shift: number;
}) {
  return (
    <div className="absolute inset-x-0 overflow-hidden" style={{ top, height }}>
      <img
        src={SRC}
        alt=""
        className="absolute left-0 top-0 w-full max-w-none"
        style={{ transform: `translateY(-${shift * 100}%)` }}
      />
    </div>
  );
}

export function ShippedCheckout() {
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(reduce ? 1 : 0);

  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    let start = 0;
    const cycle = RESET + ROLL + HOLD;
    const tick = (now: number) => {
      if (!start) start = now;
      const t = (now - start) % cycle;
      if (t < RESET) setProgress(0);
      else if (t < RESET + ROLL) setProgress(easeOut((t - RESET) / ROLL));
      else setProgress(1);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const contentShift = (HEADER + progress * SCROLL) / SRC_H;

  return (
    <div className="my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-10">
        <p className="max-w-[15rem] font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
          A detailed <LineMark>look</LineMark>.
        </p>
        <div className="flex items-center justify-end gap-4 sm:gap-8">
          <div
            role="img"
            aria-label="A detailed look at the Walmart review order that shipped. The store delivery tip sits under the payment method, $4 is already selected, and the choices are $2, $4, $6, and Custom. The review order bar stays at the top. A gray line, the disclaimer, and Place order stay at the bottom."
            className="relative w-[min(15.75rem,calc(54%-0.5rem))] shrink-0 overflow-hidden rounded-[1.42rem] bg-white shadow-[0_18px_40px_rgba(0,0,0,0.32)]"
            style={{ aspectRatio: `${SRC_W} / ${WINDOW}` }}
          >
            <Slice top="0" height={`${(HEADER / WINDOW) * 100}%`} shift={0} />
            <Slice
              top={`${(HEADER / WINDOW) * 100}%`}
              height={`${(MID / WINDOW) * 100}%`}
              shift={contentShift}
            />
            <Slice
              top={`${((HEADER + MID) / WINDOW) * 100}%`}
              height={`${(HAIR_H / WINDOW) * 100}%`}
              shift={HAIR_Y / SRC_H}
            />
            <Slice
              top={`${((HEADER + MID + HAIR_H + EXTRA) / WINDOW) * 100}%`}
              height={`${(FOOTER / WINDOW) * 100}%`}
              shift={FOOTER_START / SRC_H}
            />
          </div>
          <img
            src="/images/work/tipping-module.png?v=2"
            alt="Store delivery tip, optional. $4 is selected. Choices are $2, $4, $6, and Custom. 100% of tips go to the driver, and the amount can change for 24 hours after delivery."
            className="w-[min(16rem,calc(46%-0.5rem))] shrink-0"
          />
        </div>
      </div>
    </div>
  );
}
