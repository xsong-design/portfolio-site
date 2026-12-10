# Brief: A phone layout, not a scaled desktop

- **Date:** 2026-11-18
- **From:** Xiao (via Orchestrator)
- **To:** Designer
- **Priority:** P0
- **Related files:** `Designer/mobile-spec.md`, `site/src/components/PhoneWork.tsx`, `site/src/components/Navigation.tsx`, `site/src/components/HeroSection.tsx`

## Verbatim
> i know the website currently scales but i want the mobile version to be designed specifically to be mobile friendly rather than just the smaller version of the desktop webpage

## Intent
Under 640px the site should be composed for a phone. The wide site stays. The phone is not that page made narrower.

## Scope
- In: Phone navigation, hero, work reel, case-study facts, message cards, resume download, contact action.
- Out: A new palette or type system. Changes at 640px and wider. New copy.

## Constraints
- Greyscale + sage, Playfair / DM Sans / JetBrains Mono.
- Desktop hero stays one line with stems. The pinned stage stays at 768px and at least 640px tall (2026-11-09).
- Case text stays one field. No invented project facts.

## Ask
Replace the reflow with a phone composition and put it on the site.

## Done when
- [ ] Phone navigation is in the thumb zone, not a collapsed desktop menu
- [ ] Work is a sideways reel, one project at a time, with the next card peeking
- [ ] Hero does not carry the desktop company legend
- [ ] Desktop at 1440px is unchanged
