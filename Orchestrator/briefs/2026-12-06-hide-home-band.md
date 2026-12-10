# Brief: Hide the homepage band under the hero

- **Date:** 2026-12-06
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/app/page.tsx`, `site/src/components/AboutBand.tsx`

## Verbatim
> The homepage needs a lot of work. However, right now it's a little messy. I want to just hide that section where it says I've designed at Meta, blah, blah, blah. The section where it says I mapped the relationship, blah, blah, blah, blah. And then the three buttons underneath. So it should just go from the hero at the top, and then the first thing down is the selected works.

## Intent
The homepage goes from the hero to selected work. The companies line, the relationship line, and the three links under them are hidden.

## Scope
- In: That band on the homepage, and the empty space that sat under it.
- Out: Reworking the hero or the selected work. Deleting the band component.

## Constraints
Hide it. The copy can come back later.

## Ask
Remove the band from the homepage so selected work follows the hero.

## Done when
- The Meta line, the relationship line, and the three links are gone.
- Selected work is the next section after the hero.
