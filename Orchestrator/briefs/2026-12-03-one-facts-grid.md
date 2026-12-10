# Brief: One grid — problem, solution, role, impact

- **Date:** 2026-12-03
- **From:** Xiao (via Orchestrator)
- **To:** Front End, Case Study Writer
- **Priority:** P0
- **Related files:** `site/src/components/CaseFacts.tsx`, `site/src/app/work/[slug]/page.tsx`, `site/content/work/marketing-message-liquidity.mdx`

## Verbatim
> the other thing was, i saw you put the 4 grid into the case study at the top. I think the content is kinda of unclear and messy. I think for the example we used. they had problem, solution, role and impact. and they skipped timeline, team and company. I think i like hers better. so we can simplify and just have the 4 grid with problem solution impact and role, rather than have the double section stacked

## Intent
Liquidity’s top is one four-cell grid: Problem, Solution, Role, Impact. The role / team / timeline / company row comes off that case. The four lines stay short and use facts already on the page. Other cases keep the old row.

## Scope
- In: Liquidity header only.
- Out: Walmart cases, the chapters below the grid, new metrics.

## Constraints
$3.5 billion stays a hypothesis (2026-11-24). No team, timeline, or company inside the grid.

## Done when
- [x] Liquidity shows one grid under the title
- [x] The meta row is gone on that case
- [x] Other cases still show role, team, timeline, and company
