# Brief: Orchestrator starts the case-study skill

- **Date:** 2026-11-19
- **From:** Xiao (via Orchestrator)
- **To:** Orchestrator
- **Priority:** P0
- **Related files:** `.cursor/rules/orchestrator.mdc`, `.cursor/skills/orchestrator/SKILL.md`, `.cursor/skills/case-study-writer/SKILL.md`, `Orchestrator/CLAUDE.md`

## Verbatim
> Have the orchestrator start the skill for future iterations

## Intent
Every later case-study pass starts by reading `.cursor/skills/case-study-writer/SKILL.md` before any draft.

## Scope
- In: The always-on orchestrator rule, the orchestrator skill, and the orchestrator brief.
- Out: Rewriting Liquidity until Xiao asks for the next pass.

## Ask
Wire the skill into the path the orchestrator actually follows.

## Done when
- [x] The always-on rule names the case-study skill.
- [x] The orchestrator skill and `Orchestrator/CLAUDE.md` require it before drafting.
