# Brief: Hide Scaling, premiere Liquidity

- **Date:** 2026-12-07
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P1
- **Related files:** `site/src/lib/projects.ts`, `site/src/app/work/[slug]/page.tsx`, `site/src/components/PasswordGate.tsx`, `site/content/work/marketing-message-liquidity.mdx`

## Verbatim
> hide the scaling marketing message project. and for the liquidity project for this iteration, put a coming soon on Dec. 10 2026, and when people click into the project, you will see the hero image and the in one glace, but where the pass word input is, put a movie like coming dec. 10 2026 there like how they did with avengers doomsday

## Intent
Scaling Marketing Messages leaves the site for now. Liquidity stays listed with a December 10, 2026 premiere. The case still opens on the hero and In One Glance. The password is replaced by a black film-style date card.

## Scope
- In: hide Scaling from listings, next-project links, and its URL. Show “Coming Dec. 10 2026” on Liquidity cards. On the Liquidity case, render the date card and do not render the study body.
- Out: rewriting Liquidity or Driver Tipping copy. Changing the password on the other cases.

## Constraints
The $3.5B line stays a hypothesis inside In One Glance. Other studies still open with the password.

## Ask
Ship the hide and the premiere card.

## Done when
- [x] Scaling is absent from the homepage and /work, and its URL is a 404.
- [x] Liquidity cards say Coming Dec. 10 2026.
- [x] Liquidity shows the hero, In One Glance, and the date card, with no password and no study body.
