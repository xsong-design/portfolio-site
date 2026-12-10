# Brief: Full-width case, larger message cards

- **Date:** 2026-11-13
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/app/work/[slug]/page.tsx`, `site/src/app/globals.css`, `site/public/images/work/mm-consult.png`

## Verbatim
> Two things for the entire case study. Can we try a two or three column setup where for the main pieces that are text only, span it horizontally across the entire page? While for the sections such as WhatsApp messages, maybe we could keep the text to one column and then keep the image to another column so it's more even, or even if we want to make it a little bit more lopsided. Maybe we could try like a one column for the text and two columns for the image so that the image can be more prominent and what's in the image can be more legible. The second thing is I know the assets that I gave you are pretty, like they have their own determined size. However, think of it as a carousel. I don't know if you can mock up an additional button for me or what we can do, but also can you round out the corners so that all the corners match the biggest corner? Meaning, like the one summer formal that has a much more rounded radius, while personal style on the right hand side, the rounded corner is a straight line down. So, can you help me fix that as well?

## Intent
Text-only parts of a case span the page in columns. The WhatsApp messages take two columns beside one column of text, so the cards are large enough to read. Both cards share the fashion card’s corner radius.

## Scope
- In: The case study body layout, and the two message cards.
- Out: A made-up button on the consultation card. The words of the case.

## Ask
Widen the text. Enlarge the message row. Round the straight corner.

## Done when
- [x] Text-only passages run across the page in columns.
- [x] The message section is one column of text and two of image.
- [x] The consultation card’s right corners are rounded like the fashion card.
