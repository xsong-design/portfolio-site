# Mu Jiun Shie — projects index read

- **Date:** 2026-12-03
- **URL:** https://mujiun.github.io/portfolio/projects.html
- **Also opened:** homepage chat (`index.html`), case `projects/setupguide.html`
- **For:** Xiao, via Orchestrator. Reference only. No decision to adopt.

## What the site is

Static GitHub Pages. Commissioner, white ground, orange (`#D56C00`) pills. Projects is a 3-up grid of 13 cards (`repeat(auto-fill, minmax(330px, 1fr))`). Each card is company · type, a title, one outcome sentence, and a product screenshot. Filters: All, Insight Table, Funnel Growth, Business Tools, API/Developer Tools, Framework, Consumer Products. One card is Coming Soon and is not a link. One card (Search Ads) leaves the site for business.google.com.

The homepage is a chat. Icebreakers (“Works at Meta”, “Superpower”, “Business tools”) return a canned bio and the same cards. A project click opens the case in a full-screen iframe over the index. The case URL also works on its own.

The Day 1 Adoption case is about 10,000px. A left rail lists Overview, Context, Discover Problems, Clarify Ambiguity, Shape Solutions, Measurement, Impact & Learning. The top is a four-part block: Problems, Solutions, My Role, Impact. The rest is a large image with a one-line caption, repeated. Measurement splits ship goals from learning goals.

## Worth taking

1. **The card sentence is the result.** “Defined an adoption framework that drove +9% adoption and +19.7% revenue.” Company and type sit above it in small caps. Our homepage reel already does this (`cardSummary` + `metric` in `StickyTheater` / `PhoneWork`). The work index card (`ProjectCard`) still shows the longer `description` and hides the metric.
2. **A facts block before the story.** Problem, what shipped, role, result, in one screen. A hiring reader can stop there. Our Liquidity opening is prose (TLDR, what a message is, problem, goal). A short block in our sentences would sit in front of that without replacing it.
3. **Ship goals vs learning goals.** One table: what had to be true to launch, and what the team still wanted to learn. Useful inside a case when Xiao actually has both lists. Do not invent the numbers.
4. **One project list, two doors.** `projects-data.js` feeds the chat and the grid. We already mirror MDX into `site/src/lib/projects.ts`. Keep that as the only card source.

## Leave it

1. **The look.** Identical rounded cards, 15px titles, a 4% image zoom, a 3px arrow. It reads as a clean admin index. Our offset grid and tilt are the part that shows craft. A 3-up pill catalog would flatten that.
2. **Filters.** Six categories make sense across 13 projects. We feature three cases. The pills would be chrome, and on a phone they stack into a long list before the first card.
3. **The iframe case.** Fast if you are browsing the index. The address bar stays on `projects.html`, so a shared link, the back button, and a screen reader all get worse. Our cases are real routes. Keep that.
4. **Caption-under-screenshot writing.** “Page Design. Guidance page designed for efficiency and to avoid overload.” The picture does the work and the line does not say what was decided. Our cases are written on purpose.
5. **The chat as the front door.** Clever for someone with many launches. It hides the work behind a prompt, and the answers are canned. Our homepage is the designed sequence. A chat would compete with it.
6. **The voice and the numbers.** Role lines lead with “Secured funding,” “Drove alignment.” The card says +9% adoption. The overview says 40% user adoption and +7–9% completion, and the context still says “$XM revenue gap.” Coming soon still says the work shipped. We do not import unresolved figures or a resume voice into a case.

## Not a recommendation

Chapter labels stuck to the left of a long case. We tried a chapter marker on Liquidity and took it off (2026-11-19 snap, then 2026-12-02 dots removed). Mention only. Do not put it back unless Xiao asks.
