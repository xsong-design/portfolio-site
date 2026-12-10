# Brief: The nav animation bridges the problem and the goal

- **Date:** 2026-12-02
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/components/AdsNavMove.tsx`, `site/content/work/marketing-message-liquidity.mdx`

## Verbatim
> i think we need to somehow connect the dots with the animation. the first part of the animation is talking about the problem, while the second part where marketing messages goes inside campaigns is the goal of where we want to get to. and i think the way you portrayed it becoming a child of campaign isnt really what we were looking to do. we were looking to depriecate the marketing messages tab and campaigns tab will contain both ads and marketing messages. its actually also not that simple, because the features of marketing messages tab will spread into the other tabs as well. such as ads reporting will contain marketing messages metrics as well. as well as audiences and etc.

## Intent
The first frame is the problem: Marketing messages is its own tab. The second frame is the goal: that tab goes away. Campaigns holds ads and marketing messages. The work also spreads into Ads reporting (metrics), Audiences, and the other tabs. It is not a child row under Campaigns.

## Done when
- [ ] The animation sits between the problem and the goal.
- [ ] The second frame retires the Marketing messages tab instead of nesting it.
- [ ] Campaigns, Ads reporting, and Audiences show where that work lands, without invented features.
