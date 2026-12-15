"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { screenFor } from "@/components/CaseFacts";
import { PremiereCountdown } from "@/components/PasswordGate";
import { ScreenStage } from "@/components/VisualStage";

export default function PhoneWork({ projects }: { projects: Project[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const cards = [...el.children] as HTMLElement[];
    const left = el.scrollLeft;
    let next = 0;
    let best = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - el.offsetLeft - left);
      if (dist < best) {
        best = dist;
        next = i;
      }
    });
    setActive(next);
  };

  return (
    <section aria-label="Selected projects" className="pt-2">
      <div className="page-pad flex items-baseline justify-between gap-4">
        <h2 className="font-display text-[1.75rem] font-bold leading-none tracking-[-0.03em] text-text">
          Work<span className="text-accent">.</span>
        </h2>
        <p className="font-mono text-[0.625rem] tracking-[0.14em] text-text-muted">
          {String(active + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </p>
      </div>

      <div
        ref={scroller}
        onScroll={onScroll}
        className="phone-reel mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--page-pad)] pb-1"
      >
        {projects.map((project, i) => {
          const screen = screenFor(project.slug);
          return (
          <Link
            key={project.slug}
            href={`/work/${project.slug}#from=home`}
            data-project={project.slug}
            className="w-[82vw] shrink-0 snap-start"
          >
            <div className="relative">
              <div className="relative z-10 aspect-[4/5]">
                {screen ? (
                  <ScreenStage
                    company={project.company}
                    src={screen.src}
                    alt={screen.alt}
                    phone={screen.phone}
                    phones={screen.phones}
                    aside={screen.aside}
                    drawing={screen.drawing}
                  />
                ) : project.cardImage ? (
                  <img
                    src={project.cardImage}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: project.cardFocus ?? "center" }}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-end bg-[#1a1a1a] p-5">
                    <span className="font-display text-[1.75rem] font-bold leading-[1.05] text-white/15">
                      {project.imageText.join(" ")}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <p className="mt-4 font-mono text-[0.625rem] tracking-[0.16em] text-accent-text">
              {String(i + 1).padStart(2, "0")} · {project.company}
            </p>
            <p className="mt-1 font-display text-[1.35rem] font-semibold leading-[1.15] tracking-[-0.02em] text-text">
              {project.title}
            </p>
            {project.premiere && !screen?.drawing ? (
              <PremiereCountdown className="mt-3" until={Date.parse(project.premiere)} />
            ) : null}
            <p className="mt-2 text-[0.875rem] leading-snug text-text-secondary">
              {project.cardSummary ?? project.description}
            </p>
            {project.metric ? (
              <p className="mt-3 font-display text-[1.25rem] font-semibold leading-none tracking-[-0.02em] text-accent-text">
                {project.metric.value}
                <span className="ml-2 align-baseline font-sans text-[0.8125rem] font-normal leading-snug text-text-secondary">
                  {project.metric.label}
                </span>
              </p>
            ) : null}
          </Link>
          );
        })}
      </div>
    </section>
  );
}
