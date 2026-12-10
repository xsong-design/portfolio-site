# Brief: Carousels beside the writing

- **Date:** 2026-12-06
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/components/SessionReel.tsx`, `site/src/lib/mdx-components.tsx`, `site/content/work/search-browse-walmart.mdx`

## Verbatim
> For the carousels, I think they're too much, taking too much vertical space. Can you try moving the text inside to on top of the carousel, take it outside and then make it a 50-50, take it outside and put it next to the text that is above it that is describing it. So specifically what I mean by that is like after those three journeys we kept meeting with smaller groups, blah, blah, blah. That's the paragraph that's describing the carousel. And then we'll put the carousel to the right side of that text so they correspond with one another. And then we'll just go half screen for these carousels.

## Intent
Remove the one-liner inside each carousel. The carousel sits in the right half, next to the paragraph that already describes it.

## Done when
- [x] The smaller-sessions paragraph and its carousel share one row.
- [x] The Portland writing and its carousel share one row.
- [x] Each carousel is half the row, with no inside line.
