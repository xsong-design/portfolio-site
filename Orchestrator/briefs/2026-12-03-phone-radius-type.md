# Brief: Fix the phone after the scale-down

- **Date:** 2026-12-03
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/components/VisualStage.tsx`, `site/src/components/CaseFacts.tsx`

## Verbatim
> critique your last change. the phone ratio is aweful, update the corner radius, and resize the text. or ill provide you an asset

## Intent
The scaled-down phone should still read as a phone. Corners and type follow the device. The cover line is sized for the smaller screens.

## Scope
- In: phone corner radius, type inside the phone, cover-line size.
- Out: a replacement screenshot, unless Xiao sends one.

## Done when
- [ ] Phone corners are about an eighth of the phone’s width.
- [ ] Type inside the phone scales with it.
- [ ] The cover line is larger than the 16px size from the scale-down.
