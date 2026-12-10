"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { launch } from "@/lib/launch";

const EASE = [0.16, 1, 0.3, 1] as const;

const NAV_ITEMS = [
  ...(!launch.hideAbout ? [{ href: "/about", label: "about" }] : []),
  { href: "/contact", label: "contact" },
];

const PHONE_LINKS = [...NAV_ITEMS, { href: "/resume", label: "resume" }];

function NavLink({
  href,
  children,
  accent,
}: {
  href: string;
  children: React.ReactNode;
  accent?: boolean;
}) {
  const lineRef = useRef<HTMLSpanElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  return (
    <Link
      ref={linkRef}
      href={href}
      className={`font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase relative ${
        accent
          ? "text-accent-text hover:text-accent-hover"
          : "text-text-muted hover:text-text"
      }`}
      style={{
        transition: accent
          ? "color 0.2s"
          : "color 0.2s, letter-spacing 0.4s cubic-bezier(0.16,1,0.3,1)",
      }}
      onMouseEnter={() => {
        if (lineRef.current) lineRef.current.style.transform = "scaleX(1)";
        if (!accent && linkRef.current)
          linkRef.current.style.letterSpacing = "0.18em";
      }}
      onMouseLeave={() => {
        if (lineRef.current) lineRef.current.style.transform = "scaleX(0)";
        if (!accent && linkRef.current)
          linkRef.current.style.letterSpacing = "0.14em";
      }}
    >
      {children}
      <span
        ref={lineRef}
        className={`absolute bottom-[-4px] left-0 w-full h-px ${
          accent ? "bg-accent-hover" : "bg-accent"
        } origin-left`}
        style={{
          transform: "scaleX(0)",
          transition: "transform 0.25s cubic-bezier(0.16,1,0.3,1)",
        }}
        aria-hidden="true"
      />
    </Link>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.querySelector("[data-hero]") as HTMLElement | null;
      const threshold = hero ? hero.offsetHeight * 0.4 : 100;
      setScrolled(window.scrollY > threshold);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={prefersReduced ? { y: 0 } : { y: "-100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        className={`no-print fixed top-0 left-0 right-0 z-40 flex items-center justify-between page-pad pb-[18px] pt-[max(18px,env(safe-area-inset-top))] backdrop-blur-[16px] ${
          scrolled
            ? "bg-bg/[0.92] shadow-[0_1px_0_var(--color-border)]"
            : "bg-bg/80"
        }`}
        style={{ transition: "background 0.4s, box-shadow 0.4s" }}
      >
        <Link
          href="/"
          className="font-display text-[1.25rem] font-bold tracking-[-0.03em] text-text hover:text-accent transition-colors duration-300"
          data-hover
        >
          xiao song.
        </Link>

        {/* Desktop links */}
        <div className="hidden sm:flex items-center gap-9">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
          <NavLink href="/resume" accent>
            resume ↓
          </NavLink>
        </div>
      </motion.nav>

      <nav
        aria-label="Sections"
        className="phone-bar no-print fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-[16px] sm:hidden"
      >
        <ul
          className="grid"
          style={{ gridTemplateColumns: `repeat(${PHONE_LINKS.length}, minmax(0, 1fr))` }}
        >
          {PHONE_LINKS.map((item) => {
            const on =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={on ? "page" : undefined}
                  className={`relative flex h-14 items-center justify-center font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase ${
                    on ? "text-accent-text" : "text-text-muted"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute top-0 h-px w-6 ${on ? "bg-accent" : "bg-transparent"}`}
                  />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
