# Brief: Pair the message with its text, and rotate samples

- **Date:** 2026-11-19
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/components/MessageExamples.tsx`, `site/src/lib/mdx-components.tsx`

## Verbatim
> i like the asset that you created, however i feel that the alignment with the text on the left is kind of weird. can you make it cleaner or clean up the logic of how assets should sit next to its counterpart text? also can you create different variants of the marketing message you have and have it animated and rotate through 3-4 examples

## Intent
The WhatsApp sample should sit as a pair with the paragraph it illustrates, and the thread should rotate through a few public marketing-message examples.

## Scope
- In: The “What a marketing message is” section.
- Out: Other case-study figures. They are full-width diagrams, not a text-and-asset pair.

## Constraints
No WhatsApp logo. Examples stay on Meta’s public template copy. Respect prefers-reduced-motion.

## Ask
Heading spans the row. Under it, the paragraphs and the thread are equal columns, tops aligned, and the thread is centered in its column. Rotate four samples inside the same business thread.

## Done when
- [x] The thread lines up with the paragraphs, not the heading.
- [x] Four examples crossfade in the same WhatsApp thread.
- [x] Reduced motion keeps a single sample still.
