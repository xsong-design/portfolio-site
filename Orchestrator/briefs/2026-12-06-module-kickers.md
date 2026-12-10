# Brief: A kicker for each module

- **Date:** 2026-12-06
- **From:** Xiao (via Orchestrator)
- **To:** Front End, Case Study Writer
- **Priority:** P0
- **Related files:** `site/content/work/search-browse-walmart.mdx`, `site/src/components/CaseToc.tsx`

## Verbatim
> Actually, I like the separator for the kicker. So instead of saying the modules, let's have a kicker for top picks and then let's have a kicker for Shopify as well. However, I do want to keep the headers. However, the headers shouldn't be the generic title of the module. It should be what the module actually does. ShopI is basically progressive filtering. And Topics is our, I guess maybe you could help me describe Topics and then we can move on from go from there.

## Intent
Replace the single Modules kicker with two kickers, Top Picks and Shop By, both in the left rail. Keep a header under each kicker. The header describes the behavior. Shop By’s header is Progressive filtering. Top Picks’ header comes from what the page already says the module does: a short list of the best options, in words customers use, for a quick search and a longer one.

## Done when
- [x] Top Picks and Shop By are kickers in the rail.
- [x] The headers are not the module names.
- [x] Other headers stay off the rail.
