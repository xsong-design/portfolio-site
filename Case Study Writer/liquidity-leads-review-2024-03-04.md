# Source: Marketing Messages Campaign Liquidity

Monetization Design Leads progress review, Business Messaging, March 4, 2024. 63 slides. Internal source for the Liquidity case. Not published copy. Do not add a number, name, or claim to the site unless Xiao asks for that line.

Xiao, 2026-11-24: reference this deck for the case, and the initial research that produced budget comprehension was with Brazilian businesses only. The deck’s sample plan lists Brazil, India, Mexico, Indonesia, the US, and the UK. The case follows Xiao on Brazil. The quote already on the page is unattributed. In the deck it is spoken by a marketer in India. Leave the name off.

## What the meeting was

Progress on the end-to-end integrated Marketing Messages MVP in Ads Manager. Design and content were not final, not build-ready, and not pixel-perfect. The ask of leads: support the direction, react to the research, and name anything blocking ship review and AIP.

Aligned product brief: BX leads 12/14/23, AMD and AXP leads 11/10/23. Hypothesis: putting Marketing Messages directly into Ads Manager campaigns increases advertiser value through better campaign performance and easier adoption. Expectation then was ship-ready MVP by end of H1 2024.

## Numbers in the deck

- Upwards of $1.4B incremental revenue by 2026 for WhatsApp alone. This is the figure already on the case.
- The product brief also hypothesizes upwards of about $3.5B incremental revenue by 2030. That figure is not on the case. Leave it off unless Xiao wants it.
- Target advertisers in the brief: paid media performance marketers at large advertisers already in Ads Manager, GBGs or SBGs with $20K+ monthly ads spend. The research sample was a lower bar: more than $10K a month.

## What a marketing message is, per the deck

Works with WhatsApp only, to start. A way for a business to re-engage customers on Meta’s messaging apps with targeted, personalized campaigns. Three differences from ads:

1. Opt-in. Messages require consent and go to the business’s opted-in subscribers. Ads go to an audience Meta determines from parameters the business sets.
2. Place and ephemerality. A message stays in a thread between the business and the person, next to other conversations. An ad is fleeting, in Feed, Stories, and other placements.
3. Push, not pull. The business sends the message. Meta serves an ad per person per placement.

High-volume upload and send, with less delay, requires a formal verification process.

## Why integrate

The beta kept ads and marketing messages in separate creation flows. That limited the value. Two problems named in the brief:

1. Inefficient performance. Two campaigns and two budgets return less than one campaign, one budget, and optimization across ads and messages.
2. Hard to adopt. A new workflow, a separate setup, and a manual split. Alpha and beta felt familiar and were still difficult because the setup was duplicated.

After activation, one campaign and one objective can show ads and send messages. People on WhatsApp and Instagram or Facebook can be reached in any of those apps. Optimized delivery decides the share of budget. The design goal was adoption of fully liquid campaigns without surprising advertisers that subscribers would get messages, without hurting creation or revenue, and without hurting the consumer experience in messaging.

## Principles and the four-part approach

1. Marketing messages are not ads and should not be presented as a type of ad.
2. Liquidity through opinionated defaults. Simplicity and automation.
3. Every action predictable. Clear expectations, easy to explore.
4. Protect the consumer. Messages should feel timely, relevant, personal, and expected.

Four moves:

1. Proactive activation. Only after the business turns marketing messages on at the account level. A virtual WhatsApp number can be used to activate. Recommendations can lead a business there. After activation, reply handling and a subscriber upload are required before a send. Draft creation is still possible before that. The person who activates the account is often not the person who later creates the campaign.
2. Confirmation of intent. Obvious when a campaign will send messages. Easy to opt out. Possible to configure a set as ads only or messages only. Once activated, creation includes both by default. Budget across ads and messages is optimized for ROI. It must be explicit in creation that messages may send, and clear how to turn them off.
3. Audience distinction. Who can receive a message is not who might be served an ad. The audience card is the first create-flow card, after a first-run notice, that says messages are included. Message audience defaults to all subscribers.
4. Intentional language. Minimal new terms.

Create-flow details in the deck, beyond the opt-out:

- Estimated daily results adds estimated messages delivered, above reach, because delivery is higher in the funnel than an impression, and because messages delivered is used for billing. It also signals that replies may need to be managed.
- Placements card holds the control to turn messages off for the set, separate from Advantage+ placements, so people are less likely to leave Advantage+.
- Creative: single image, video, carousel, Advantage+ creative, dynamic product messages, auto-optimization, conversational replies, payments, and Flows.
- An account-level preconfigured response is required to send. It can be customized per message. Gen AI can suggest questions and responses.

Terminology if activated: “ad account” and “advertiser” stay. Navigation shifts from ad sets to sets, and from ads to ads and messages. Billing line becomes “advertising and marketing message services.” New metric: Messages Delivered.

## Timeline in the deck

- Q2 2023: tune click optimization for WhatsApp marketing messages inside the separate Ads Manager tab.
- Q4 2023: closed alpha, separate tab, no liquidity. Tune offsite conversion optimization. Backend lift test.
- Q1 2024: beta, still a separate tab, no liquidity.
- Q2 2024: launch-ready integrated MVP with click optimization under 1–2 objectives.
- Q3 2024: MVP.
- 2025+: refine, more objectives, performance goals, creative optimization, automations, full target audience.

This deck’s window is not the case’s Q4 2022 – Q3 2024 role timeline. Do not replace the case timeline from this deck alone.

## Research

Moderated prototype tests. Focus was the create flow, because many advertisers meet marketing messages there after someone else activated the account and uploaded subscribers.

Sample in the deck: 10 performance marketers from the large-advertiser panel. Daily or weekly Ads Manager users who create campaigns. More than $10K a month. Markets named for part 1: Brazil, India, Mexico, Indonesia, the US, and the UK. Xiao says the initial research that produced budget comprehension was with Brazilian businesses only. The case follows that.

Task: create a Traffic campaign, then an ads-only campaign. Five of ten got a detailed product intro meant to stand in for a Meta rep. Everyone was watched uninterrupted, then questioned.

Two prototypes, after BX PXR on February 1 said a new card in the create flow was not an option. CDP still wanted a variant tested. Each was primary for 5 of 10 and secondary for 4 of 10:

- A: turn messages off in the modified Placements card.
- B: turn messages off in the modified Audiences card.

A third “Tactics” card was only a follow-up in 5 of 10, not the main test.

What worked:

- All 10 found the audience-card changes. Nine of 10 understood a WhatsApp message would go out in the thread as part of the campaign.
- Eight of 10 found how to turn messages off. Audience placement fit the mental model slightly better: 4 of the 8 who saw both preferred Audience, because it meant a list they brought would not get the campaign. Two preferred Placements, treating WhatsApp like another placement. Two wanted the control in both places.
- Seven of 10 understood consent was the business’s job. Three were less clear. One assumed Meta would bring the WhatsApp subscribers and own consent.

What failed:

- Audience. Seven of 10 were confused about who would receive the campaign, or whether it was an ad or a WhatsApp message. Four of 10 were confused by the targeting layout. Two assumed inclusion and exclusion under “show more options” would apply to uploaded subscribers.
- Budget. Every participant was worried about optimized delivery to subscribers. Nine of 10 expected every subscriber to receive the message, and therefore that budget would go to subscribers first and only then to ads. One assumed an even split and disliked it. Two assumed a larger budget would mean more messages. This was called out as a possible block on adoption or a reason to stop a campaign mid-flight.
- The off switch was discoverable and still felt too subtle to 7 of 10. Accidental send was the fear, including a coupon meant for new people going to existing subscribers.
- Creative. Zero of 10 found the message-optimization entry before publish. Three of 10 succeeded only after a post-publish prompt. Once shown, they wanted it.

The deck’s explanation for the conflict: email and SMS habits say a list means everyone gets the message and the sender segments it; Ads Manager habits say Meta optimizes the audience and the budget; WhatsApp is personal, and a message is expected to cost more than an ad.

Recommendations, not all solvable in the create flow:

- Friction against an accidental publish. Ideas included per-person permission to send, and an account setting for whether messages are on by default.
- Group ads-targeting controls apart from subscriber controls. Targeting suggestions for subscribers later. The MVP had no shared targeting constraints. The long-term hope was to apply constraints to both. Showing both in one card made it hard to say that ads controls do not apply to subscribers.
- Put message creative next to ads creative controls, in Creative or Preview, and add friction to optimize before publish.
- Outside the flow: explain optimized delivery at activation, a calculator for how budget might split, and sales education. GTM had to carry a lot of the budget education.

Quote already on the case, from this deck: Vinayak, CPG, India, on expecting 60–70% of budget on WhatsApp. Other named participants are in the deck. Do not add their names to the site unless Xiao wants a quote.

## Options the team had already killed or parked

Sixteen options across 2023, in three families: separate tools, partial integration, full integration. Full integration was the goal of this phase. Six full-integration create flows were drawn. Three were aligned for testing, then BX leads cut new cards. What remained for the main test was modifying existing cards: Placements, or Audiences.

Placements scored as the lighter change and the one that matched existing create-flow convention, with a risk of touching the placements mental model and of not being obvious enough. A new card scored higher on clarity and on letting a set be ads, messages, or both, with more prominence and more commitment in Ads Manager.

## Risks named in March 2024

- Slow adoption because optimized budget across ads and messages was novel. Mitigation: backend lift tests and GTM case studies. Residual risk: moderate.
- Revenue regression from any Ads Manager change. Mitigation: UI only after account activation, usability research, guardrail metrics, phased rollout. Residual: moderate.
- Placements as a mental model for “where ads show” does not match how people think about messaging. Residual after mitigations: very low.
- Creative that has to feel native to a thread. Residual: very low.
- Relevance for subscribers needs deeper customer context than ads optimization. Residual: moderate.
- Shipping at the same time as Automation Unification would confound the test. MVP was planned for BAU first. Residual: low.

Three product tensions: how prominent and how much friction a send should have; optimized delivery is the value and also the thing advertisers did not expect; putting a paid product that is not an ad into Ads Manager without harming that experience.

Tension inside Monetization: Business Messaging wanted messages on by default and visible enough to prevent accidents, because the goal was ROI and revenue. Ads wanted additions minimal, to protect the manager and its revenue. WhatsApp wanted higher friction so only high-quality threads got a message.

## As of this deck, what was next

Share the research, extend the design into the automation-unification create flow under the sales objective, review with Unification Circle, define the phased rollout, finalize the MVP, ship review and AIP, more research, backend lift tests mid-Q1 to early Q2, GTM with BX and AXP in April, launch-ready MVP in June.

The case’s later chapters already go past this meeting: the shipped L2 rail and inline budget guidance, and the reporting new-user experience. This deck is the concept-test moment, not the shipped end state. The reporting appendix here is an earlier plan: messages as a breakdown line next to placements, and Messages Delivered not in the default table so most campaigns would not show an empty column. Advertisers would be told after a first mixed campaign how to add the metric. That is consistent with the case line that the columns were not the default.
