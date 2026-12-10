# Brief: Local site shows the case studies

- **Date:** 2026-11-13
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/lib/launch.ts`, `site/src/app/page.tsx`, `site/src/app/work/page.tsx`

## Verbatim
> create a local setup of my website without the hidden case studies, so i can go through them on my local device

> i meant i want to see whats hidden, cuz my website right now is showing coming soon for casestudies. so i need a local version where i can see my studies so i can work through them

## Intent
The public site stays coming soon. Localhost shows every case study, including Scaling Marketing Messages, so Xiao can read and revise them.

## Scope
- In: Local dev lists all four studies on the homepage and the work index.
- Out: About. The public coming-soon launch.

## Constraints
`launch.hideWork` stays on for a production build.

## Ask
Turn work on when the site is running locally, and list every study.

## Done when
- [x] localhost shows all four case studies, including Scaling Marketing Messages.
- [x] The public coming-soon behavior stays in place for production.
