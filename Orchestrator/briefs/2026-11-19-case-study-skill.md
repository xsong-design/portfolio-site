# Brief: One case-study skill, one voice

- **Date:** 2026-11-19
- **From:** Xiao (via Orchestrator)
- **To:** Case Study Writer
- **Priority:** P0
- **Related files:** `.cursor/skills/case-study-writer/SKILL.md`, `Case Study Writer/craft-bar.md`, `.cursor/skills/orchestrator/SKILL.md`

## Verbatim
> Sorry, I didn't read your last iteration. I think both iterations are starting to work in the right direction, but can you just tell me one thing, why are we not using the case study writing skill? I feel like constantly we created the skill, but we're never using it. Each case, I want, I want there to be a tone and voice for every single case study and one cohesive voice for the entirety of my site that sounds like me, that sounds human written. I don't want things to be choppy. I don't want run-on sentences either, but they should at least have proper sentence structures and not just read in short bursts of text that is ex, way, overly direct.

## Intent
Explain the gap. Make case-study voice a real skill the orchestrator must read, with one voice for every case: human, full sentences, not choppy, not run-on.

## Scope
- In: The skill, the orchestrator routing line, the writer’s required reading.
- Out: Another Liquidity rewrite until he has read this and asks for the next pass.

## Constraints
Same voice as the resume skill, at case-study length. Facts still come from Xiao.

## Ask
Create the skill and point the routing at it.

## Done when
- [x] `.cursor/skills/case-study-writer/SKILL.md` exists.
- [x] Orchestrator must read it before case-study drafts.
- [ ] Xiao hears the next Liquidity section in that voice.
