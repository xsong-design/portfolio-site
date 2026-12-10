# Brief: Remove the work page

- **Date:** 2026-12-07
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/app/work/page.tsx`, `site/src/components/Navigation.tsx`, `site/src/components/CaseBack.tsx`

## Verbatim
> lets remove the work page all together for now, it doesnt look good and we already have work on the homepage

## Intent
The work index is gone. Selected work lives on the homepage. Case studies stay.

## Scope
- In: The `/work` index, the nav link, and the case-study link that sent people back to that page.
- Out: Case study pages. The homepage work section.

## Constraints
Someone who opens `/work` lands on the homepage work, not a blank error.

## Ask
Take the work page out of the site.

## Done when
- The nav has no work link.
- `/work` does not show the old list.
- A case study still opens, and Back returns to that project on the homepage.
