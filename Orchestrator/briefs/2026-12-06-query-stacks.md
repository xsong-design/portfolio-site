# Brief: Query stacks

- **Date:** 2026-12-06
- **From:** Xiao (via Orchestrator)
- **To:** Case Study Writer, Front End
- **Priority:** P0
- **Related files:** `site/src/components/PageStructures.tsx`, `site/content/work/search-browse-walmart.mdx`

## Verbatim
> add back in one liner for the image for how modules sit as well. the idea of these structures is so that the products we are testing these modules against have a structure to how modules are laid out. because for example someone can search battery, which is only a subject and very broad, vs someone can search with an attribute attached such as AA. and when someone searchs with subject attribute and brand such as duracell double aa batteries. the differnt stacks of search we should present

## Intent
Put one fixed one-liner back in the page-structure frame. It names the query stacks: battery, then AA, then Duracell double A. The paragraph says these structures give the tested products a layout for the modules. The line does not change when the tab changes, so the frame stays one size.

## Done when
- [x] The frame has one line.
- [x] The line stays put when the sheet changes.
- [x] The paragraph states the subject, attribute, and brand example.
