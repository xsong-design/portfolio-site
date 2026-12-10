# Brief: Open the title, hero, and In One Glance

- **Date:** 2026-12-06
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/app/work/[slug]/page.tsx`, `site/src/components/PasswordGate.tsx`

## Verbatim
> I want to do a more holistic change for the entire website. I think every single case study, when you open it, there should be a password protection that we already have. However, I want to change that screen for each case study. So for every single case study, when it opens, it should show the hero all the way down from the title to the hero image to the in a glance. And then after in a glance is where the password protection comes in. That way, users, anyone with or without a password can at least see roughly what the project is, get an idea of what it looks like, instead of just having them being stuck at a password protection screen. Do you know what I mean?

## Intent
Every case study shows the title, the hero, and In One Glance without a password. The password starts after In One Glance and covers the rest of the study.

## Scope
- In: All case study pages.
- Out: The work index. The password itself. Production hideWork.

## Constraints
Same password and same session as the existing gate. Someone who already entered it still sees the full study.

## Ask
Move the gate to after In One Glance on every case.

## Done when
- A locked case shows the title, hero, and In One Glance.
- The rest of that case stays hidden until the password.
- This is true for every case study.
