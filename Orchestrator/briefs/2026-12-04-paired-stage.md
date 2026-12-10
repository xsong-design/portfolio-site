# Brief: Paired stage is the case visual

- **Date:** 2026-12-04
- **From:** Xiao (via Orchestrator)
- **To:** Front End, Designer
- **Priority:** P0
- **Related files:** `site/src/components/VisualStage.tsx`, `site/content/work/search-browse-walmart.mdx`

## Verbatim
> So the phone screen, as well as the hundreds of queries, the phone screen and the Excel visual should be part of the same larger visual. I want to use the same exact format that we did for the hero image where we place it inside the dark green background and then we place them left to right of each other, left and right with a tiny bit of overlap. That way we can also put a little text, a one-liner in there, and then we want to set that as a pattern to use across all my projects.

## Intent
One component, `CaseStage`, is the hero format used inside a case: dark green panel, one-liner, two pieces left to right with a small overlap. Search & Browse uses it for the top-queries sheet and the area-rugs phone. Other cases use the same stage when they have a pair.

## Done when
- [x] The sheet and the phone share one dark green panel.
- [x] They sit left and right, overlapping a little.
- [x] A one-liner sits in the panel.
- [x] The stage is a shared component, not a one-off layout.
