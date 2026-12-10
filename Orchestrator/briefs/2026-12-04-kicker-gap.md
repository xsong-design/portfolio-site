# Brief: A kicker sits one step above its content

- **Date:** 2026-12-04
- **From:** Xiao (via Orchestrator)
- **To:** Designer, Front End
- **Priority:** P0
- **Related files:** `site/src/components/SectionDivider.tsx`, `site/src/app/work/[slug]/page.tsx`, `site/src/lib/mdx-components.tsx`

## Verbatim
> Also, the spacing looks a bit off. Make sure that you're using the design agent. The spacing between overview and problem is much smaller than overview and evolving search. I think we need to close the space between overview and evolving search, and then we need to set that as a standard for all our kickers and the content that follows.

## Intent
The gap under In One Glance, before Problem, is the standard. Overview was stacking the divider margin, a page pad, and the first heading’s top margin, so Evolving search sat too far down. A kicker’s own bottom margin is the gap. The block under it does not add another top pad.

## Done when
- [x] Overview to Evolving search matches In One Glance to Problem.
- [x] The same gap follows the other kickers.
