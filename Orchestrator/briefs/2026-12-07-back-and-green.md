# Brief: Green premiere, clear corners, back to the source

- **Date:** 2026-12-07
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P1
- **Related files:** `site/src/components/PasswordGate.tsx`, `site/src/components/StickyTheater.tsx`, `site/src/app/work/[slug]/page.tsx`

## Verbatim
> looks, good, use more of the green, dont use black for the trailer style coming soon background. also on the home page in the paralax, i just saw that the visuals have a radius ont he edges but its black? make it transparant so we can see the radius. Lastly for all case studies, when you click in and type in password the first action at the top is back to work, it should be back to whereever the user came from, if its from home page it should take you to the project in the paralax scroll on the home page. if they came from work page, it should go back to work. right now i think the bug is also that it takes you back to the password screen which is a weird experience

## Intent
The December 10 card is green, not black. Homepage project frames show their rounded corners against the page. Back on a case returns to the project on the homepage, or to the open work list, and does not show the password again.

## Scope
- In: premiere background, parallax frame background, back link destination, keeping the work list open after the password.
- Out: case study copy. Changing the password itself.

## Constraints
Homepage intro stays below the first screen. Other cases still use the password before the study body.

## Ask
Ship the three fixes.

## Done when
- [x] The date card background is the site green.
- [x] Parallax frame corners are transparent.
- [x] Back from a homepage project returns to that project in the scroll.
- [x] Back from the work page returns to the work list, not the password screen.
