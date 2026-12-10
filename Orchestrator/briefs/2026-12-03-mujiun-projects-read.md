# Brief: Read Mu Jiun’s projects page

- **Date:** 2026-12-03
- **From:** Xiao (via Orchestrator)
- **To:** Researcher
- **Priority:** P1
- **Related files:** `Researcher/mujiun-projects-read.md`, `site/src/components/ProjectCard.tsx`, `site/src/lib/projects.ts`

## Verbatim
> hey orchestrator i want you to take a look at this website that i found from my co-worker. i want you to give me few pros and cons we can learn for incorporate back into our own site: https://mujiun.github.io/portfolio/projects.html

## Intent
A short read of Mu Jiun Shie’s portfolio (projects index, chat homepage, and one case) against our site. Pros and cons only. Nothing gets built unless Xiao picks a piece.

## Scope
- In: projects index, homepage chat, one case (`projects/setupguide.html`). What is worth borrowing, and what would fight our direction.
- Out: implementing filters, a chat homepage, or rewriting case voice. No new metrics. No visual direction change.

## Constraints
Light mode, motion-forward, few deep cases, WCAG AA, Lighthouse 90+. Case voice stays product-first (case-study skill). Homepage already shows `cardSummary` and `metric` on the work reel. The work index card still shows the longer `description`. Chapter dots were removed from Liquidity on 2026-11-19 / 2026-12-02.

## Ask
Write the read to `Researcher/mujiun-projects-read.md`. Reply to Xiao with a few pros, a few cons, and what is actually worth taking.

## Done when
- [x] Page, chat, and one case reviewed in the browser
- [x] Note filed
- [x] Xiao has the short list, with no build started
