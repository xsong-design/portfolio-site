"use client";

import { useEffect, useState } from "react";

type Media = "image" | "video" | "carousel" | "products" | "offer";

const examples: { id: string; body: string; actions: string[]; media: Media }[] = [
  {
    id: "Single image",
    body: "Introducing a new face lotion, made to hydrate dry skin.",
    actions: ["Shop now"],
    media: "image",
  },
  {
    id: "Single video",
    body: "The same lotion, shown in a short video.",
    actions: ["Shop now"],
    media: "video",
  },
  {
    id: "Carousel",
    body: "A sale, told across a few cards. Friday through Monday.",
    actions: ["Buy now"],
    media: "carousel",
  },
  {
    id: "Product messages",
    body: "Self care bundle. A few products for someone who just signed up.",
    actions: ["View items"],
    media: "products",
  },
  {
    id: "Offers",
    body: "Buy 1 get 1 free. A code they can copy.",
    actions: ["Copy offer code", "Shop now"],
    media: "offer",
  },
];

const HOLD_MS = 5200;

function Block({ className = "" }: { className?: string }) {
  return <span className={`block rounded-sm bg-[#D7E4D4] ${className}`} aria-hidden />;
}

function Media({ kind }: { kind: Media }) {
  if (kind === "video") {
    return (
      <span className="relative mb-2 block h-24 rounded-sm bg-[#D7E4D4]" aria-hidden>
        <span className="absolute left-1/2 top-1/2 grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90">
          <span className="ml-0.5 border-y-[6px] border-l-[9px] border-y-transparent border-l-[#075E54]" />
        </span>
      </span>
    );
  }
  if (kind === "carousel") {
    return (
      <span className="mb-2 grid grid-cols-2 gap-1" aria-hidden>
        <Block className="h-20" />
        <Block className="h-20 bg-[#C5D6C2]" />
      </span>
    );
  }
  if (kind === "products") {
    return (
      <span className="mb-2 block" aria-hidden>
        <Block className="h-16" />
        <span className="mt-2 block text-[0.75rem] font-semibold leading-tight text-[#111B21]">
          Self care bundle
        </span>
        <span className="mt-0.5 block text-[0.65rem] text-[#667781]">8 items</span>
      </span>
    );
  }
  if (kind === "offer") {
    return <Block className="mb-2 h-16" />;
  }
  return <Block className="mb-2 h-24" />;
}

export function MessageExamples() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % examples.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, [reduce, paused]);

  const current = examples[index];

  return (
    <section className="my-16">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-x-16">
        <div>
          <p className="mb-5 text-[1.0625rem] leading-[1.85] text-text-secondary">
            A marketing message needs consent, and the business sends it in
            the WhatsApp thread, next to its other conversations. The first
            version ran on WhatsApp.
          </p>
          <p className="text-[1.0625rem] leading-[1.85] text-text-secondary">
            An ad is fleeting, and Meta places it in Feed, Stories, and the
            other placements.
          </p>
        </div>
        <figure
          className="mx-auto w-full max-w-[26rem]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden rounded-2xl border border-black/10 shadow-sm">
            <div className="flex items-center gap-3 bg-[#075E54] px-3 py-2.5 text-white">
              <span className="text-xl leading-none" aria-hidden>
                ‹
              </span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/20 text-sm font-semibold">
                A
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold leading-tight">
                  Atelier
                </span>
                <span className="block text-[0.65rem] leading-tight text-white/75">
                  Business account
                </span>
              </span>
            </div>
            <div className="bg-[#ECE5DD] px-3 py-4" aria-hidden>
              <div className="grid">
                {examples.map((example, i) => (
                  <div
                    key={example.id}
                    className={`col-start-1 row-start-1 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                      i === index ? "z-10 opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="max-w-[95%] rounded-lg rounded-tl-sm bg-white px-2 pb-1.5 pt-2 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]">
                      <Media kind={example.media} />
                      <p className="text-[0.8125rem] leading-snug text-[#111B21]">{example.body}</p>
                      <p className="mt-1 text-right text-[0.65rem] leading-none text-[#667781]">11:59</p>
                    </div>
                    <div className="mt-1 max-w-[95%] overflow-hidden rounded-lg bg-white shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]">
                      {example.actions.map((action) => (
                        <div
                          key={action}
                          className="border-t border-black/5 py-2.5 text-center text-[0.8125rem] font-medium text-[#00A884] first:border-t-0"
                        >
                          {action}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 flex gap-2" aria-hidden>
            {examples.map((example, i) => (
              <span
                key={example.id}
                className={`h-px flex-1 ${i === index ? "bg-accent" : "bg-border"}`}
              />
            ))}
          </div>
          <figcaption className="mt-3 font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase text-text-muted">
            {reduce
              ? "Single image, single video, carousel, product messages, and offers."
              : `${current.id}. A business message in WhatsApp.`}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
