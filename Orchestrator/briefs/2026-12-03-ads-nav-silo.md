# Brief: Show the marketing-messages silo opening into Ads Manager

- **Date:** 2026-12-03
- **From:** Xiao (via Orchestrator)
- **To:** Designer
- **Priority:** P0
- **Status:** Proposal. Not decided.
- **Related files:** `site/src/components/AdsNavMove.tsx`

## Verbatim
> how can we for the problem and goal visual, show that originally ads manager was a place for businesses to create and manager their ads across metas ecosystem. alpha and beta for marketing messages was inside its own tab. from overview to ads reporting to audiences were all nested inside this tab, while every other tab was ads related. however the goal was for marketing messages to integrate into the entirety of ads manager. so creation sits with ads creation within the campaigns tab, where businesses already manage their campaigns. metrics will move to ads reporting so that businesses can view their campaign metrics from one place. audiences will contain both ads targeting as well as subscriber uploaders for marketing messages. and account overview will contain all stratigies. How can we show that

## Proposal
Keep the one card and the two locked steps. The problem draws Ads Manager as the ads product, with marketing messages as its own open tab. Overview, reporting, and audiences sit inside that tab.

## Revision
Xiao: the goal is unclear. It shows nested features, and the integration is hard to see.

The goal is one list, with nothing indented. A single line at the top of the card says marketing messages now run across Ads Manager. Account overview, Campaigns, Ads reporting, and Audiences sit on that one surface. Each row names the tab and where the work landed, on the same line: every strategy, creation, metrics, ads targeting and subscriber uploaders. The separate tab is gone.
