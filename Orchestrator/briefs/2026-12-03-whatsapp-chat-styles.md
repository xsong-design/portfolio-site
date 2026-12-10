# Brief: Match a real WhatsApp chat

- **Date:** 2026-12-03
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/components/CaseFacts.tsx`, `site/public/images/work/chat-wallpaper.svg`

## Verbatim
> are you able to find whatsapp assets find actual whatsapp chat screens and make sure to update the background and buttons styles of the example

## Intent
The overview phone should read as a WhatsApp chat. The ground is the cream chat color. The Shop now control is a white button with green text and a link mark, the way a marketing-message button is drawn.

## Scope
- In: chat background and the Shop now button on the overview phone.
- Out: copying WhatsApp’s wallpaper file, the cover line, the Ads Manager shot.

## Constraints
Do not ship WhatsApp’s own wallpaper artwork. Use the public chat color and an original faint pattern.

## Ask
Update the example phone’s background and button to the real chat styles.

## Done when
- [ ] The chat ground is `#ECE5DD`.
- [ ] The button is a white card with green text, not an outlined pill.
