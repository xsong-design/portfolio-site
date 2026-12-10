# Brief: Lock the problem and the goal, one paragraph at a time

- **Date:** 2026-12-02
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/components/AdsNavMove.tsx`, `site/src/app/work/[slug]/page.tsx`

## Verbatim
> i think what we need to do is remove the dot scroll visual on the right hand side of the screen. what im thinking is for this paralax scroll for the problem and the goal needs to be one paragraph at a time. the screen should lock on this section till they scroll through the paralax.

## Intent
Remove the chapter dots. The problem and the goal take over the screen. Each paragraph is its own step. The page stays on that screen until those steps are finished. The nav on the right changes from the problem to the goal with the paragraphs.

## Done when
- [ ] The dot spine is gone from the case.
- [ ] The section locks, and each paragraph advances with the scroll.
- [ ] The nav stays on the right and changes when the goal paragraphs begin.
