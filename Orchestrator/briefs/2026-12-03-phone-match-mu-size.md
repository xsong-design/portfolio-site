# Brief: Phone matches Mu’s scale

- **Date:** 2026-12-03
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/components/VisualStage.tsx`, `site/src/components/CaseFacts.tsx`

## Verbatim
> now the phone is too small. JUST copy what mujin has, rough sizing wise

## Intent
The phone should be about as tall as the desktop shot, the way it is in Mu’s overview. The Ads Manager image stays full width of its area.

## Scope
- In: phone height and width in `VisualStage`, relative to the screenshot.
- Out: cover-line wording, screenshot asset, phone message copy.

## Constraints
Do not shrink the desktop shot to make the phone fit. About half the phone sits on the screenshot, the rest hangs on the dark field.

## Ask
Size the phone from the screenshot’s height, at a standard phone proportion.

## Done when
- [ ] Phone height is about the same as the Ads Manager image.
- [ ] The image is still full width of its area.
