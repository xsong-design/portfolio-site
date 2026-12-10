"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

function LogoMark({
  src,
  label,
  className,
}: {
  src: string;
  label: string;
  className: string;
}) {
  return (
    <img
      src={src}
      alt=""
      role="img"
      aria-label={label}
      className={`mx-[0.12em] inline-block w-auto align-[-0.12em] ${className}`}
    />
  );
}

function MetaMark() {
  return <LogoMark src="/images/logos/meta.svg" label="Meta" className="h-[0.78em]" />;
}

function DoorDashMark() {
  return <LogoMark src="/images/logos/doordash.svg" label="DoorDash" className="h-[0.78em]" />;
}

function WalmartMark() {
  return <LogoMark src="/images/logos/walmart-app.svg" label="Walmart" className="h-[0.95em]" />;
}

function AwakeMark() {
  return <LogoMark src="/images/logos/awake.png" label="Awake" className="h-[0.95em]" />;
}

function LivecontrolMark() {
  return <LogoMark src="/images/logos/livecontrol-dot.png" label="Livecontrol" className="h-[0.72em]" />;
}

const COMPANIES = [
  { name: "Meta", src: "/images/logos/meta.svg", mark: "h-[0.78em]" },
  { name: "DoorDash", src: "/images/logos/doordash.svg", mark: "h-[0.78em]" },
  { name: "Walmart", src: "/images/logos/walmart-app.svg", mark: "h-[0.95em]" },
  { name: "Awake", src: "/images/logos/awake.png", mark: "h-[0.95em]" },
  { name: "Livecontrol", src: "/images/logos/livecontrol-dot.png", mark: "h-[0.72em]" },
];

const LOVES = [
  { name: "golf", emoji: "⛳️" },
  { name: "basketball", emoji: "🏀" },
  { name: "skiing", emoji: "⛷️" },
  { name: "music", emoji: "🎵" },
];

const SWAP = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

export function CompaniesLine() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [loveIndex, setLoveIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % COMPANIES.length);
      setLoveIndex((current) => (current + 1) % LOVES.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [reduce]);

  const company = COMPANIES[reduce ? 0 : index];
  const love = LOVES[reduce ? 0 : loveIndex];

  return (
    <section className="page-pad py-16 sm:py-24">
      <p className="max-w-[62rem] font-display text-[clamp(1.2rem,1.8vw,1.5rem)] font-medium leading-[1.55] tracking-[-0.02em] text-accent">
        <span className="sr-only">
          Sr. Product Designer with 8+ years of experience with Meta, DoorDash, Walmart, Awake, and Livecontrol. I love to navigate complexity, work with talented people and design great experiences. In my free time I enjoy golf, basketball, skiing, and music.
        </span>
        <span className="block">
        Sr. Product Designer with 8+ years of experience with{" "}
        <span className="relative inline-block h-[1.35em] w-[11.5rem] translate-y-[0.18em] text-accent-text" aria-hidden>
          <AnimatePresence mode="wait">
            <motion.span
              key={company.name}
              initial={reduce ? false : { opacity: 0, y: "0.35em" }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: "-0.35em" }}
              transition={SWAP}
              className="absolute inset-y-0 left-0 flex items-center gap-[0.3em]"
            >
              <LogoMark src={company.src} label={company.name} className={company.mark} />
              {company.name}
            </motion.span>
          </AnimatePresence>
        </span>
        </span>
        I love to navigate complexity, work with talented people and design great experiences. In my free time I enjoy{" "}
        <span className="relative inline-block h-[1.35em] w-[1.5em] translate-y-[0.18em]" aria-hidden>
          <AnimatePresence mode="wait">
            <motion.span
              key={love.name}
              initial={reduce ? false : { opacity: 0, y: "0.35em" }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: "-0.35em" }}
              transition={SWAP}
              className="absolute inset-0 flex items-center text-[1.15em] leading-none"
            >
              {love.emoji}
            </motion.span>
          </AnimatePresence>
        </span>
      </p>
    </section>
  );
}

export default function AboutBand() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "start 0.28"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [72, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.15, 1]);
  const navY = useTransform(scrollYProgress, [0.35, 1], reduce ? [0, 0] : [28, 0]);
  const navOpacity = useTransform(scrollYProgress, [0.35, 1], reduce ? [1, 1] : [0, 1]);

  return (
    <section
      id="about"
      ref={ref}
      aria-label="About"
      className="flex min-h-[100svh] flex-col justify-between page-pad py-[14vh] sm:py-[16vh]"
    >
      <motion.div style={{ y, opacity }} className="max-w-[44rem]">
        <p className="font-display text-[clamp(1.7rem,3.4vw,2.65rem)] font-medium leading-[1.35] tracking-[-0.025em] text-text">
          I&apos;ve designed at <MetaMark /> Meta, <DoorDashMark /> DoorDash, and{" "}
          <WalmartMark /> Walmart, and with <AwakeMark /> Awake and{" "}
          <LivecontrolMark /> Livecontrol.
        </p>
        <p className="mt-8 max-w-[36rem] font-display text-[clamp(1.2rem,2vw,1.55rem)] font-medium leading-[1.45] tracking-[-0.02em] text-text-secondary">
          I map the relationships before the pixels. Between the person using
          the product and the people building it. The design system is already
          there. Craft still has to live in it.
        </p>
      </motion.div>

      <motion.nav
        aria-label="On this page"
        style={{ y: navY, opacity: navOpacity }}
        className="mt-16 grid gap-8 border-t border-border pt-8 sm:grid-cols-3"
      >
        <BandLink href="/xiao-song-resume.pdf" download label="01" title="Download resume" note="PDF" />
        <BandLink href="#work" label="02" title="Selected work" note="On this page" />
        <BandLink href="#resume" label="03" title="Resume" note="Further down" />
      </motion.nav>
    </section>
  );
}

function BandLink({
  href,
  label,
  title,
  note,
  download,
}: {
  href: string;
  label: string;
  title: string;
  note: string;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      download={download}
      className="group block"
    >
      <span className="font-mono text-[0.625rem] font-medium tracking-[0.14em] text-accent">
        {label}
      </span>
      <span className="mt-3 block font-display text-[1.35rem] font-semibold tracking-[-0.02em] text-text transition-colors duration-200 group-hover:text-accent-text">
        {title}
      </span>
      <span className="mt-1 block font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase text-text-muted">
        {note}
      </span>
    </a>
  );
}
