# Brief: Two agents on Driver Tipping

- **Date:** 2026-12-06
- **From:** Xiao (via Orchestrator)
- **To:** Case Study Writer, Front End
- **Priority:** P0
- **Related files:** `site/content/work/driver-tipping-walmart.mdx`, `site/src/components/CaseFacts.tsx`, `site/src/lib/mdx-components.tsx`

## Verbatim
> hey orchestrator im gonna have two agents running the tipping to project to move faster

## Intent
Driver Tipping moves with two agents at once. Each owns a lane so they do not edit the same file.

## Lanes
- **Copy.** Case Study Writer. Owns `site/content/work/driver-tipping-walmart.mdx` and the Driver Tipping sentences inside `site/src/components/CaseFacts.tsx`. Does not edit components, images, or `mdx-components.tsx`.
- **Visuals.** Front End. Owns `TippingHero`, `CompetitorTips`, `TippingTried`, new tipping components, and tipping images. Does not edit the MDX file or the CaseFacts sentences. When a visual is ready, name the tag. The copy agent places it.

## Shared, do not touch
`site/src/app/globals.css`, `site/src/app/work/[slug]/page.tsx`, the Search & Browse case, and `decisions.md`. One file, one agent. If a lane needs the other file, stop and say so.

## Done when
- [ ] Each tipping chat is told which lane it has before it edits.
- [ ] Neither agent writes in the other lane’s files.
