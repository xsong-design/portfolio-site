"use client";

import Link from "next/link";
import { CompaniesLine } from "@/components/AboutBand";
import HeroSection from "@/components/HeroSection";
import StickyTheater from "@/components/StickyTheater";
import ComingSoonTheater from "@/components/ComingSoonTheater";
import ComingNext from "@/components/ComingNext";
import SectionDivider from "@/components/SectionDivider";
import ScrollReveal from "@/components/ScrollReveal";
import { getReviewProjects } from "@/lib/projects";
import { launch } from "@/lib/launch";

export default function Home() {
  return (
    <main>
      <HeroSection />

      <CompaniesLine />

      <div id="work" className="scroll-mt-24">
        <div className="hidden sm:block">
          <SectionDivider label="selected work" />
          <div className="page-pad pb-4">
            <ScrollReveal>
              <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-6">
                <h2 className="font-display text-[clamp(1.5rem,2.8vw,2.5rem)] font-bold leading-[0.9] tracking-[-0.03em] text-accent">
                  selected work.
                </h2>
                {launch.wip && launch.hideWork ? (
                  <p className="font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase text-text-muted sm:mb-2">
                    coming soon
                  </p>
                ) : null}
              </div>
            </ScrollReveal>
          </div>
        </div>

      {launch.hideWork ? (
        <ComingSoonTheater />
      ) : (
        <>
          <StickyTheater projects={getReviewProjects()} />
          <ComingNext />
        </>
      )}
      </div>

      <SectionDivider label={launch.hideAbout ? "resume" : "background"} />

      <section id="resume" className="scroll-mt-24 page-pad pb-12 sm:pb-[clamp(4rem,8vw,6rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-6 sm:gap-[clamp(2rem,4vw,4rem)] items-start">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-6">
              <h2 className="font-display text-[1.5rem] sm:text-[clamp(1.5rem,2.8vw,2.5rem)] font-bold leading-[0.9] tracking-[-0.03em] text-accent">
                {launch.hideAbout ? "resume." : "about."}
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="pt-2">
              {launch.hideAbout ? (
                <>
                  <p className="text-[1.0625rem] leading-[1.75] text-text-secondary max-w-[500px]">
                    {launch.hideWork
                      ? "This site is a work in progress. Case studies are still being written. The resume is current — view it here or download a PDF."
                      : "The resume is current — view it here or download a PDF."}
                  </p>
                  <Link
                    href="/resume"
                    className="group inline-flex items-center gap-2 mt-8 font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase text-accent-text hover:text-accent-hover"
                    style={{
                      transition:
                        "color 0.2s, gap 0.4s cubic-bezier(0.16,1,0.3,1)",
                    }}
                    data-hover
                  >
                    View resume
                    <span className="text-sm inline-block transition-transform duration-400 ease-smooth group-hover:translate-x-1.5">
                      &rarr;
                    </span>
                  </Link>
                </>
              ) : (
                <>
                  <p className="text-[1.0625rem] leading-[1.75] text-text-secondary max-w-[500px]">
                    Product designer at Meta building{" "}
                    <em className="font-display font-medium text-text">
                      enterprise messaging tools
                    </em>{" "}
                    for millions of businesses. I care about making complex
                    systems feel simple and bringing craft to every interaction.
                  </p>
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-2 mt-8 font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase text-accent-text hover:text-accent-hover"
                    style={{
                      transition:
                        "color 0.2s, gap 0.4s cubic-bezier(0.16,1,0.3,1)",
                    }}
                    data-hover
                  >
                    More about me
                    <span className="text-sm inline-block transition-transform duration-400 ease-smooth group-hover:translate-x-1.5">
                      &rarr;
                    </span>
                  </Link>
                </>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
