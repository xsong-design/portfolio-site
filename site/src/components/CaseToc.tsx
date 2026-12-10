"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Item = { id: string; label: string };

const SPRING = { type: "spring" as const, stiffness: 420, damping: 28, mass: 0.7 };

function shown(id: string) {
  const el = document.getElementById(id);
  if (!el) return null;
  if (document.documentElement.dataset.workOpen === "1") return el;
  if (el.closest("[data-rest]")) return null;
  return el;
}

function readItems(): Item[] {
  const items: Item[] = [];
  if (shown("glance")) items.push({ id: "glance", label: "In One Glance" });
  if (shown("overview")) items.push({ id: "overview", label: "Overview" });
  if (shown("tackled")) items.push({ id: "tackled", label: "How I tackled the problem" });
  if (shown("competitors")) items.push({ id: "competitors", label: "Competitive research" });
  if (shown("direction")) items.push({ id: "direction", label: "The direction" });
  if (shown("tip-explorations")) items.push({ id: "tip-explorations", label: "Explorations" });
  if (shown("glass")) items.push({ id: "glass", label: "Project Glass" });
  if (shown("placement")) items.push({ id: "placement", label: "Where it sits in checkout" });
  if (shown("shipped")) items.push({ id: "shipped", label: "What shipped" });
  if (shown("explorations")) items.push({ id: "explorations", label: "The endless explorations" });
  if (shown("research")) items.push({ id: "research", label: "Collaborating with customers" });
  if (shown("top-picks")) items.push({ id: "top-picks", label: "Top Picks" });
  if (shown("shop-by")) items.push({ id: "shop-by", label: "Shop By" });
  if (shown("in-search")) items.push({ id: "in-search", label: "How the modules sit in search" });
  if (shown("impact")) items.push({ id: "impact", label: "Impact" });
  if (shown("takeaways")) items.push({ id: "takeaways", label: "Takeaways" });

  const flow = document.querySelector(".case-flow");
  if (!flow || (document.documentElement.dataset.workOpen !== "1" && flow.closest("[data-rest]"))) {
    return items;
  }

  flow.querySelectorAll<HTMLElement>("section[id]").forEach((section) => {
    if (section.dataset.toc === "false") return;
    const kicker = section.querySelector("p");
    const heading = section.querySelector("h2");
    const label = (kicker?.textContent || heading?.textContent || section.id).trim();
    items.push({ id: section.id, label });
  });

  flow.querySelectorAll<HTMLElement>("h2[id]").forEach((heading) => {
    if (document.getElementById("tackled")) return;
    if (heading.closest("section[id]")) return;
    const label = (heading.textContent || heading.id).trim();
    items.push({ id: heading.id, label });
  });

  return items;
}

export function CaseToc() {
  const reduce = useReducedMotion();
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState(0);
  const [marker, setMarker] = useState(0);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => setOpen(document.documentElement.dataset.workOpen === "1");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-work-open"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const found = readItems();
    setItems(found);
    if (!found.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = found
        .map((item) => document.getElementById(item.id))
        .filter((node): node is HTMLElement => node !== null);
      if (!sections.length) return;

      const read = window.scrollY + window.innerHeight * 0.28;
      const tops = sections.map(
        (section) => section.getBoundingClientRect().top + window.scrollY,
      );
      const first = sections[0].getBoundingClientRect();
      const last = sections[sections.length - 1].getBoundingClientRect();
      setVisible(first.top < window.innerHeight * 0.8 && last.bottom > 120);

      let index = 0;
      for (let i = 0; i < tops.length; i++) {
        if (read >= tops[i]) index = i;
      }
      setActive(index);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [open]);

  useEffect(() => {
    const link = links.current[active];
    if (link) setMarker(link.offsetTop + link.offsetHeight / 2 - 8);
  }, [active, items]);

  if (!items.length) return null;

  return (
    <nav
      aria-label="In this case"
      aria-hidden={!visible}
      className="pointer-events-none fixed top-32 z-30 hidden w-40 min-[90rem]:block"
      style={{
        left: "max(var(--page-pad), calc((100% - min(100%, var(--case-column))) / 2 - 11rem))",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.3s",
      }}
    >
      <ol className="relative">
        <motion.span
          aria-hidden
          className="absolute left-0 h-4 w-px bg-accent"
          initial={false}
          animate={{ top: marker }}
          transition={reduce ? { duration: 0 } : SPRING}
        />
        {items.map((item, i) => {
          const on = i === active;
          return (
            <li key={item.id}>
              <a
                ref={(node) => {
                  links.current[i] = node;
                }}
                href={`#${item.id}`}
                data-hover
                tabIndex={visible ? undefined : -1}
                aria-current={on ? "true" : undefined}
                className={`pointer-events-auto block py-1.5 pl-3 font-mono text-[0.5625rem] font-medium uppercase leading-snug tracking-[0.12em] transition-colors duration-200 ${
                  on ? "text-accent-text" : "text-text-muted hover:text-text"
                }`}
                onClick={(event) => {
                  const node = document.getElementById(item.id);
                  if (!node) return;
                  event.preventDefault();
                  node.scrollIntoView({
                    behavior: reduce ? "auto" : "smooth",
                    block: "start",
                  });
                  history.replaceState(null, "", `#${item.id}`);
                }}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
