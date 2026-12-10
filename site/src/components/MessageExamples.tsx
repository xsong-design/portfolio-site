"use client";

import { useEffect, useState } from "react";

const examples = [
  {
    id: "Coupon",
    title: "Our Winter Sale is on!",
    body: "Shop now through the end of December and use code WINTER25 to get 30% off your entire order.",
    action: "Copy code",
  },
  {
    id: "Seasonal offer",
    title: "Our Summer Sale is on!",
    body: "Shop now through the end of August and use code 25OFF to get 25% off of all merchandise.",
    action: "Shop now",
  },
  {
    id: "Thank-you",
    title: null,
    body: "As a thank you for your last order, please enjoy 15% off your next order. Use code loyal15 at checkout.",
    action: "Shop now",
  },
  {
    id: "Cart reminder",
    title: null,
    body: "You left items in your cart! Don't worry, we saved them. Checkout now below.",
    action: "Checkout",
  },
];

const HOLD_MS = 5200;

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
      <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.01em] text-text">
        What is a marketing message?
      </h3>
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-x-16">
        <div>
          <p className="text-[1.0625rem] leading-[1.85] text-text-secondary mb-5">
            A marketing message is not an ad. It requires consent, and it
            goes only to subscribers the business already has. An ad goes to
            an audience Meta assembles from parameters the business sets. The
            first version of this ran on WhatsApp.
          </p>
          <p className="text-[1.0625rem] leading-[1.85] text-text-secondary">
            The message stays in that WhatsApp thread, next to the business’s
            other conversations, and the business sends it. An ad is fleeting,
            and Meta places it in Feed, Stories, and the other placements.
          </p>
        </div>
        <figure
          className="mx-auto w-full max-w-[26rem] lg:mx-auto"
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
                    <div className="max-w-[95%] rounded-lg rounded-tl-sm bg-white px-3 pb-1.5 pt-2 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]">
                      {example.title ? (
                        <p className="text-[0.8125rem] font-semibold leading-snug text-[#111B21]">
                          {example.title}
                        </p>
                      ) : null}
                      <p className="mt-1 text-[0.8125rem] leading-snug text-[#111B21]">
                        {example.body}
                      </p>
                      <p className="mt-1 text-right text-[0.65rem] leading-none text-[#667781]">
                        10:24
                      </p>
                    </div>
                    <div className="mt-1 flex max-w-[95%] items-center justify-center rounded-lg bg-white py-2.5 text-[0.8125rem] font-medium text-[#00A884] shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]">
                      {example.action}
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
                className={`h-px flex-1 ${
                  i === index ? "bg-accent" : "bg-border"
                }`}
              />
            ))}
          </div>
          <figcaption className="mt-3 font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase text-text-muted">
            {reduce
              ? "Samples from Meta’s public templates. Coupon, seasonal offer, thank-you, cart reminder."
              : `${current.id}. A business message in WhatsApp.`}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
