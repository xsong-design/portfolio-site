# Brief: Scale the overview screens down together

- **Date:** 2026-12-03
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/components/VisualStage.tsx`

## Verbatim
> keep the ratio of sizing for desktop and phone, but scale everything down. the image vs the one liner seems a bit off right now

## Intent
The Ads Manager shot and the phone stay in the same size relationship. The pair gets smaller so it sits with the cover line.

## Scope
- In: cap the media group in `VisualStage`. Give the line the room that frees.
- Out: phone-to-desktop ratio, cover-line wording, the PNG.

## Constraints
Phone height stays 80% of the desktop image. The phone keeps its proportion.

## Done when
- [ ] Desktop and phone are smaller, and the phone is still 80% of the desktop height.
- [ ] The line is no longer a narrow stack beside a full-width screen.
