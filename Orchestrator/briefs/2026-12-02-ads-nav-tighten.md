# Brief: Tighten the nav scroll

- **Date:** 2026-12-02
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/components/AdsNavMove.tsx`

## Verbatim
> the direction looks right, i just think theres way too much whitespace during the interaction. i wonder if you have any ideas to fix that.

## Intent
Keep the nav on the right, and keep the scroll as the thing that changes it from the problem to the goal. Drop the tall empty track. The goal follows the problem at the normal distance, and the card updates when that heading reaches the reading line.

## Done when
- [ ] The problem and the goal sit close together.
- [ ] The card still starts as the problem and changes to the goal as the reader scrolls.
