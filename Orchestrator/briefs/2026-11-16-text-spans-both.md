# Brief: Text spans the row; visuals sit beside it

- **Date:** 2026-11-16
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/app/globals.css`, `site/src/lib/mdx-components.tsx`

## Verbatim
> i think you misunderstood what im trying to do, i think the 3 or now maybe 2 column design allows for solo text sections to span across both columns as a single field. while for sectiosn that have visual elements can be more side by side, taking up to one column each. I think looking at your iteration, i saw that your solo text sections fill in column by column rather than the whole width of 3 columns

## Intent
A text-only passage is one field across the full width. A passage with a visual splits side by side, one column for the words and one column for the visual.

## Scope
- In: The case study text flow, and the WhatsApp message row.
- Out: The words of the case. The card corners.

## Ask
Stop the newspaper columns. Let text span the row. Keep the messages beside the definition, one column each.

## Done when
- [x] A text paragraph is one block across the page, not filled column by column.
- [x] The message section is two equal columns: words, then the two cards.
