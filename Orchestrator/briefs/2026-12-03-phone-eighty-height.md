# Brief: Phone at 80% of the desktop height

- **Date:** 2026-12-03
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/components/VisualStage.tsx`

## Verbatim
> alright keep the scale of the phone, but make it 80% of the height of the current desktop screen

## Intent
The phone keeps its proportion. Its height is 80% of the Ads Manager image. It still sits on the right edge.

## Scope
- In: phone height in `VisualStage`.
- Out: phone shape, cover line, screenshot asset.

## Constraints
Do not change the phone aspect ratio. Do not shrink the desktop shot to fit the phone.

## Ask
Set the phone height to 80% of the screenshot.

## Done when
- [ ] Phone height is about 80% of the Ads Manager image height.
- [ ] The phone is still a standard phone proportion.
