"use client";

import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;
const INK = "color-mix(in srgb, var(--color-accent) 65%, transparent)";
const RAIL = "color-mix(in srgb, var(--color-accent) 20%, transparent)";

const RAILS = [
  { id: "ascender", top: "0.12em" },
  { id: "xheight", top: "0.32em" },
  { id: "baseline", top: "0.78em" },
  { id: "descender", top: "1.02em" },
] as const;

type Letter = {
  id: string;
  ch: string;
  mark?: "crown" | "tittle" | "loop" | "bowl" | "arch";
};

const XIAO: Letter[] = [
  { id: "x", ch: "x" },
  { id: "i", ch: "i", mark: "tittle" },
  { id: "a", ch: "a" },
  { id: "o-xiao", ch: "o", mark: "crown" },
];

const SONG: Letter[] = [
  { id: "s", ch: "s", mark: "bowl" },
  { id: "o-song", ch: "o" },
  { id: "n", ch: "n", mark: "arch" },
  { id: "g", ch: "g", mark: "loop" },
];

/** Vertical stems only. Spread across the name — not clustered on xiao. */
type Callout = {
  text: string;
  letterId: string;
  side: "above" | "below";
  stemRem: number;
  primary?: boolean;
};

const CALLOUTS: Callout[] = [
  {
    text: "Awake",
    letterId: "i",
    side: "above",
    stemRem: 3.5,
  },
  {
    text: "Meta",
    letterId: "o-xiao",
    side: "above",
    stemRem: 1.25,
    primary: true,
  },
  {
    text: "Livecontrol",
    letterId: "n",
    side: "above",
    stemRem: 3.5,
  },
  {
    text: "Walmart",
    letterId: "s",
    side: "below",
    stemRem: 2.25,
  },
  {
    text: "DoorDash",
    letterId: "g",
    side: "below",
    stemRem: 3.25,
  },
];

/** Gap between stem tip and the letter edge */
const TIP_GAP_PX = 12;

type Tip = { x: number; y: number };

/** Darker green for the name. Lighter sage for the letter details. */
const NAME = "var(--color-accent-text)";
const FILL = "color-mix(in srgb, var(--color-accent) 70%, var(--color-bg))";

function Glyph({ ch, mark }: { ch: string; mark?: Letter["mark"] }) {
  if (ch === "\u00a0" || !mark) return <>{ch}</>;

  const clip =
    mark === "tittle"
      ? "inset(0 12% 66% 12%)"
      : mark === "loop"
        ? "inset(58% -30% -45% -30%)"
        : mark === "bowl"
          ? "inset(54% -36% -28% -36%)"
          : mark === "crown"
            ? "inset(-14% -26% 48% -26%)"
            : "inset(-18% -28% -12% 58%)";

  return (
    <span className="relative inline-block">
      {ch}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ color: FILL, clipPath: clip }}
      >
        {ch}
      </span>
    </span>
  );
}

function NameLetter({
  letter,
  index,
  noMotion,
  letterRefs,
}: {
  letter: Letter;
  index: number;
  noMotion: boolean;
  letterRefs: MutableRefObject<Record<string, HTMLSpanElement | null>>;
}) {
  return (
    <motion.span
      ref={(el) => {
        letterRefs.current[letter.id] = el;
      }}
      data-letter={letter.id}
      className="relative inline-block"
      initial={noMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 0.5,
        ease: EASE,
        delay: 0.04 * Math.min(index, 5),
      }}
    >
      <Glyph ch={letter.ch} mark={letter.mark} />
    </motion.span>
  );
}

export default function HeroSection() {
  const prefersReduced = useReducedMotion();
  const noMotion = !!prefersReduced;

  const frameRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const [tips, setTips] = useState<Record<string, Tip>>({});

  const measure = useCallback(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const fr = frame.getBoundingClientRect();
    if (fr.width === 0) return;

    const next: Record<string, Tip> = {};
    for (const c of CALLOUTS) {
      const el = letterRefs.current[c.letterId];
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const tipY =
        c.side === "above" ? r.top - TIP_GAP_PX : r.bottom + TIP_GAP_PX;
      next[c.letterId] = {
        x: ((r.left + r.width / 2 - fr.left) / fr.width) * 100,
        y: ((tipY - fr.top) / fr.height) * 100,
      };
    }
    setTips(next);
  }, []);

  useLayoutEffect(() => {
    measure();
    const frame = frameRef.current;
    if (!frame) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(frame);
    window.addEventListener("resize", measure);
    document.fonts?.ready?.then(() => measure());
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return (
    <section
      data-hero
      className="relative flex flex-col items-stretch justify-end page-pad overflow-visible sm:min-h-[100svh] sm:items-center sm:justify-center sm:py-[clamp(5rem,12vh,8rem)]"
    >
      <div ref={frameRef} className="hero-frame relative">
        {/* Rails */}
        <div
          className="hidden sm:block absolute left-0 right-0 pointer-events-none z-0"
          style={{ top: "4.5rem", height: "1.1em" }}
          aria-hidden
        >
          {RAILS.map((rail) => (
            <div
              key={rail.id}
              className="absolute left-0 right-0"
              style={{ top: rail.top, borderTop: `1px dotted ${RAIL}` }}
            />
          ))}
        </div>

        {/* Product designer — on the baseline rail (em must use display size, not label size) */}
        <motion.span
          className="hidden sm:block absolute z-20 whitespace-nowrap pointer-events-none"
          style={{
            right: 0,
            top: "calc(4.5rem + 0.78em)",
            transform: "translateY(-50%)",
          }}
          initial={noMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.6 }}
        >
          <span
            className="font-display italic font-normal tracking-[0.01em]"
            style={{ fontSize: "0.6875rem", color: INK }}
          >
            Product designer
          </span>
        </motion.span>

        <h1
          className="relative z-10 m-0 text-left font-display font-bold leading-[0.92] tracking-[-0.02em] sm:text-center sm:leading-[1.1] sm:whitespace-nowrap"
          style={{ fontSize: "1em", color: NAME }}
        >
          <span className="block sm:inline">
            {XIAO.map((letter, i) => (
              <NameLetter
                key={letter.id}
                letter={letter}
                index={i}
                noMotion={noMotion}
                letterRefs={letterRefs}
              />
            ))}
          </span>
          <span className="mt-[0.08em] block pl-[18%] sm:mt-0 sm:inline sm:pl-0">
            <span className="hidden sm:inline">{"\u00a0"}</span>
            {SONG.map((letter, i) => (
              <NameLetter
                key={letter.id}
                letter={letter}
                index={i + XIAO.length + 1}
                noMotion={noMotion}
                letterRefs={letterRefs}
              />
            ))}
          </span>
        </h1>

        {/* Vertical callouts — tip sits just off the letter, not on it */}
        <div className="hidden sm:block absolute inset-0 z-20 pointer-events-none">
          {CALLOUTS.map((c, i) => {
            const tip = tips[c.letterId];
            if (!tip) return null;
            const above = c.side === "above";
            const delay = 0.5 + i * 0.06;

            return (
              <motion.div
                key={c.text}
                className="absolute flex flex-col items-center"
                style={{
                  left: `${tip.x}%`,
                  top: `${tip.y}%`,
                  width: "max-content",
                  height: `${c.stemRem}rem`,
                  transform: above
                    ? "translate(-50%, -100%)"
                    : "translate(-50%, 0)",
                  justifyContent: above ? "flex-end" : "flex-start",
                }}
                initial={noMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, ease: "easeOut", delay }}
              >
                {above && (
                  <span
                    className="font-display italic font-normal tracking-[0.01em] whitespace-nowrap"
                    style={{
                      fontSize: c.primary ? "0.75rem" : "0.6875rem",
                      color: INK,
                      marginBottom: "0.35rem",
                    }}
                  >
                    {c.text}
                  </span>
                )}

                {/* Tip nearest the letter; stem between tip and label — never through the name */}
                {!above && (
                  <span
                    className="shrink-0"
                    style={{
                      width: 3,
                      height: 3,
                      background: INK,
                    }}
                    aria-hidden
                  />
                )}

                <span
                  className="w-px flex-1 min-h-[0.5rem]"
                  style={{ background: INK }}
                  aria-hidden
                />

                {above && (
                  <span
                    className="shrink-0"
                    style={{
                      width: c.primary ? 4 : 3,
                      height: c.primary ? 4 : 3,
                      background: INK,
                    }}
                    aria-hidden
                  />
                )}

                {!above && (
                  <span
                    className="font-display italic font-normal tracking-[0.01em] whitespace-nowrap"
                    style={{
                      fontSize: "0.6875rem",
                      color: INK,
                      marginTop: "0.35rem",
                    }}
                  >
                    {c.text}
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.div
        className="sm:hidden mt-8"
        initial={noMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut", delay: 0.4 }}
      >
        <p
          className="font-display italic text-[1.0625rem] leading-snug"
          style={{ color: INK }}
        >
          Product designer
        </p>
        <p className="mt-1 font-mono text-[0.625rem] font-medium tracking-[0.16em] uppercase text-accent-text">
          Meta
        </p>
      </motion.div>
    </section>
  );
}
