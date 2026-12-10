# Brief: Smaller logos, case heroes on the cards

- **Date:** 2026-12-07
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P1
- **Related files:** `site/src/components/VisualStage.tsx`, `site/src/components/ProjectCard.tsx`, `site/src/components/StickyTheater.tsx`

## Verbatim
> for the hero images on the home page, can you make the logos inside slightly smaller? and then also make sure to fill in the visuals for each project on the work page. and then make sure everything has the latest visuals from the casestudy hero

## Intent
Company marks in the homepage project frames are a step smaller. The work page shows a real visual for each project, and those visuals match the current case-study hero.

## Scope
- In: homepage logo size, work-page card visuals, homepage frames that were still on an older or empty screen.
- Out: case-study copy. Scaling Marketing Messages, which stays hidden.

## Constraints
The case hero is the source. Liquidity is the ads screen and the Winter Sale phone. Tipping is the checkout screen and the after-delivery screen. Search is the three search phones.

## Ask
Ship the size change and point every listing visual at the case hero.

## Done when
- [x] Homepage logos are slightly smaller.
- [x] Each work-page project shows its case-hero screens.
- [x] The homepage frames show those same screens.
