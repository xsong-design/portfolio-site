"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { LineMark } from "@/components/VisualStage";

const ease = [0.22, 1, 0.36, 1] as const;

function PhotoReel({
  slides,
  label,
  title,
  embedded = false,
}: {
  slides: { src: string; alt: string }[];
  label: string;
  title?: ReactNode;
  embedded?: boolean;
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index];

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [reduce, paused, slides.length]);

  const go = (next: number) => {
    setPaused(true);
    setIndex((next + slides.length) % slides.length);
  };

  const frame = (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      data-reel-index={index}
    >
      {title ? (
        <p className="mb-4 font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
          {title}
        </p>
      ) : null}
      <div className={`flex items-center justify-center overflow-hidden rounded-2xl bg-[#1F261F] ${embedded ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className="max-h-full w-full object-contain"
            initial={reduce ? false : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -28 }}
            transition={{ duration: reduce ? 0 : 0.45, ease }}
          />
        </AnimatePresence>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="font-mono text-[0.5625rem] font-medium tracking-[0.14em] uppercase text-[#C6E3BE]">
          {index + 1} / {slides.length}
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
  );

  return (
    <div
      className={embedded ? undefined : "rounded-[28px] bg-[#2C332C] p-3 sm:p-4"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      {frame}
    </div>
  );
}

export function SessionReel() {
  return (
    <PhotoReel
      label="Smaller working sessions"
      slides={[
        {
          src: "/images/work/session-room.jpg",
          alt: "A working session around a conference table. A whiteboard of search sketches is on the wall.",
        },
        {
          src: "/images/work/session-quick-value.jpg",
          alt: "A teammate at a whiteboard titled Quick Value, with two phone sketches and a list of sofa products.",
        },
        {
          src: "/images/work/session-users.jpg",
          alt: "A teammate writes on a whiteboard about new users and returning users, while another person listens.",
        },
        {
          src: "/images/work/session-call.jpg",
          alt: "Two teammates in a room talk with a third person joining on a video call.",
        },
        {
          src: "/images/work/session-presenting.jpg",
          alt: "A teammate presents beside a whiteboard of price and social-proof ideas.",
        },
        {
          src: "/images/work/session-price.jpg",
          alt: "A whiteboard titled Price / Social, with filter sketches, review notes, and a For You module.",
        },
        {
          src: "/images/work/session-tv.jpg",
          alt: "A whiteboard of TV search results, with For You, best price, returning users, and type ahead.",
        },
        {
          src: "/images/work/session-red.jpg",
          alt: "A red-marker sketch of a phone search page: top rated, filters, browse tiles, and trending.",
        },
      ]}
    />
  );
}

export function CoCreationReel() {
  return (
    <PhotoReel
      embedded
      label="Co-creation study in Portland"
      title={
        <>
          The <LineMark>study</LineMark>.
        </>
      }
      slides={[
        {
          src: "/images/work/portland-room.jpg",
          alt: "A co-creation session. Laminated search modules cover a long table, and a camera records the room.",
        },
        {
          src: "/images/work/portland-boards.jpg",
          alt: "Sheets of laminated modules grouped on a table, while two people sort individual cards.",
        },
        {
          src: "/images/work/portland-rug.jpg",
          alt: "A rug shopping scenario, with laminated modules for picks, deals, filters, and a design of the month.",
        },
        {
          src: "/images/work/portland-cards.jpg",
          alt: "Two people at a table arrange laminated module cards into a shopping journey.",
        },
        {
          src: "/images/work/study-modules.png",
          alt: "A sheet of sketched search modules from the working files, including Top Picks, Curated for you, Design of the month, and filters.",
        },
      ]}
    />
  );
}

function DraftBoard() {
  const groups = ["Product managers", "Product designers", "Category specialists", "Engineers"];
  const named: Record<string, string> = {
    "1-1": "Top Picks",
    "1-3": "Walmart's Pick",
    "2-2": "Shop By",
    "3-0": "Stack Recall",
  };
  return (
      <div aria-label="A draft board. Columns for product managers, product designers, category specialists, and engineers. A few picks read Top Picks, Shop By, Stack Recall, and Walmart's Pick. The rest are blurred.">
      <p className="mb-4 font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
        The <LineMark>draft</LineMark>.
      </p>
      <div className="grid grid-cols-[1rem_minmax(0,1fr)] gap-1.5">
        <span aria-hidden="true" />
        <div className="grid grid-cols-4 gap-1.5">
          {groups.map((group) => (
            <p
              key={group}
              className="font-mono text-[0.5rem] font-medium leading-tight tracking-[0.1em] uppercase text-[#C6E3BE]"
            >
              {group}
            </p>
          ))}
        </div>
      </div>
      {[1, 2, 3, 4].map((round) => (
        <div key={round} className="mt-1.5 grid grid-cols-[1rem_minmax(0,1fr)] items-center gap-1.5">
          <span className="font-mono text-[0.5625rem] text-[#C8C8C2]">{round}</span>
          <div className="grid grid-cols-4 gap-1.5">
            {groups.map((group, index) => {
              const name = named[`${round}-${index}`];
              return (
                <div key={group} className="flex h-7 items-center rounded-md bg-[#F4F4F1] px-1.5">
                  {name ? (
                    <span className="font-display text-[0.625rem] font-semibold leading-none tracking-[-0.02em] text-[#1A1A1A]">
                      {name}
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="block h-1.5 rounded-full bg-[#1A1A1A]/30 blur-[2px]"
                      style={{ width: `${58 + ((round * 3 + index * 7) % 34)}%` }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export function DraftStudy() {
  return (
    <div className="my-10 grid items-start gap-8 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:grid-cols-2 lg:gap-10">
      <DraftBoard />
      <CoCreationReel />
    </div>
  );
}
