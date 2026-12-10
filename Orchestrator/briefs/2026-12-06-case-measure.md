# Brief: Case studies stop at 60rem

- **Date:** 2026-12-06
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/app/work/[slug]/page.tsx`, `site/src/app/globals.css`

## Verbatim
> Can you also set a maximum width that the case studies can go up to. you can work off of the visuals. make sure that the horizontal visuals have clean spacing inside. and when the screen starts getting wider, the width of the case study should stop expanding, it will just make the visuals have crazy gaps between the one liners and the assets

## Intent
Cap every case study at the content width where the horizontal stages were tuned, 60rem. Wider screens do not stretch the one-liners away from the phones. The left rail stays where it is.

## Done when
- [x] Case study content stops at 60rem.
- [x] At a 1600px viewport the Top Picks stage is still 960px wide, with equal inset on the left text and the right phone.
