# Brief: Left-align the competitor timeline

- **Date:** 2026-12-06
- **From:** Xiao (via Orchestrator)
- **To:** Designer
- **Priority:** P0
- **Related files:** `site/src/components/CompetitorStudy.tsx`

## Verbatim
> I think it looks really good. I just wonder if the alignment is a little bit weird. We could keep it all center aligned. It looks fine. Or actually, do we just left align everything, including the checkout pre transaction, delivered post delivery? So it reads, so there's not double rags on both sides.

## Intent
Left-align the timeline so each step, the tip label, and the service names share one edge. Center alignment was ragging both sides.

## Scope
- In: Step names, pre-transaction, post-delivery, and the service rows. The dots sit on that same left edge.
- Out: The one-liner on the left of the figure. The companies and the two tip moments.

## Constraints
The timeline still runs slot selection, search, checkout, delivery, delivered.

## Ask
Left-align the columns and keep the line connecting the dots.

## Done when
- Checkout and Delivered read from the left, with their labels and services.
- The other steps share that same left edge.
