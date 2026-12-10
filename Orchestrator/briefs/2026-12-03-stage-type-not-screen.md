# Brief: Keep the desktop screen large

- **Date:** 2026-12-03
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/components/VisualStage.tsx`

## Verbatim
> id rather make the words smaller than make the desktop screen smaller. it looks off right now

## Intent
The Ads Manager shot should stay large. The cover line gets smaller so the screen can take the room. The phone still only tucks over the right edge.

## Scope
- In: type size and column split in `VisualStage`. Screenshot at full width of its area. Phone overhangs the right edge instead of shrinking the image.
- Out: cover-line wording, phone screen content, the four pillars.

## Constraints
Light mode. The stage stays the standard visual. Do not invent a new asset.

## Ask
Restore the desktop screenshot size. Reduce the cover line. Keep the phone overlap small.

## Done when
- [ ] The screenshot is not scaled down inside its column.
- [ ] The cover line is smaller than the previous clamp.
- [ ] Only a small part of the phone covers the screenshot.
