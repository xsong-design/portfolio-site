# Brief: Outcome on the work card, scan at the top of Liquidity

- **Date:** 2026-12-03
- **From:** Xiao (via Orchestrator)
- **To:** Front End, Case Study Writer
- **Priority:** P0
- **Related files:** `site/src/components/ProjectCard.tsx`, `site/src/lib/mdx-components.tsx`, `site/content/work/marketing-message-liquidity.mdx`, `Researcher/mujiun-projects-read.md`

## Verbatim
> i like it, lets execute from the takes

## Intent
Build the three takes from the Mu Jiun read. The work index card leads with the outcome line and the metric. Liquidity opens with a short scan in our sentences, from facts already on the page. The ship-goals / learning-goals table is not built: those two lists are not in the case, and they are not invented.

## Scope
- In: `ProjectCard` uses `cardSummary` and `metric` when they exist. A scan of four cells at the top of the Liquidity case only.
- Out: filters, chat homepage, iframe cases, chapter rail, new metrics, a ship-vs-learn table, rewrites of the TLDR or later chapters.

## Constraints
Case voice: full sentences, product first, no new numbers. The $3.5 billion line stays a hypothesis (2026-11-24). Role, team, timeline, and company already sit in the case header, so the scan does not repeat a role box. Light mode, WCAG AA.

## Ask
Front End: update the work index card. Case Study Writer: the four sentences, then place them.

## Done when
- [x] Work index shows the short line and the metric for Liquidity, tipping, and search
- [x] Liquidity opens with the scan, and the rest of the case is unchanged
- [x] No ship-vs-learn table
