# Brief: Liquidity countdown

- **Date:** 2026-12-09
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P1
- **Related files:** `site/src/components/PasswordGate.tsx`, `site/src/lib/premiere.ts`, `site/src/app/work/[slug]/page.tsx`, `site/src/components/StickyTheater.tsx`, `site/src/components/PhoneWork.tsx`

## Verbatim
> for the liquidity case study on the coming soon, lets update to end of day friday. instead of writing it, just have a count down timer

## Intent
The Liquidity coming-soon card no longer writes a date. It counts down to the end of Friday, December 11, 2026, Pacific time. The homepage line does the same, so it does not still say Dec. 10.

## Done when
- [x] The case-study coming-soon field is a days / hours / minutes / seconds timer.
- [x] The timer ends at 11:59:59pm Pacific on Friday, December 11, 2026.
- [x] The homepage no longer writes Dec. 10.
