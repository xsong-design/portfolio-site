# Phone layout

Designer call, 2026-11-18, second pass. Xiao said the site scaling is not a mobile design. Under 640px the page is composed for a phone. From 640px up, nothing in this file applies. The one-line hero, the stems, and the pinned stage stay.

## 1. Storyboard

### Opening

```
Phase 1 (0ms): Ground is #F5F5F5. The top bar is the name only.
Phase 2 (0–200ms): "xiao" then "song" reveal, opacity, 40ms stagger
Phase 3 (400ms): "Product designer" and "Meta" appear under the name
The first work card is already in the next band. No empty viewport.

Scroll down: the reel stays put until the finger moves sideways.
Sideways [snap]: one card settles, the count steps 01 / 04.
The next card stays in view by about 18% of the width. That peek is the cue to swipe.
```

Stillness after the reveal is right. The motion on a phone is the swipe, not a pin.

### Bottom bar

```
The bar is fixed to the bottom, above the home indicator.
The current item is sage, with a short sage rule above the word.
Tap swaps the page. No overlay, no hamburger.
```

## 2. Spatial map

```
┌─ phone ──────────────────────────────┐
│ xiao song.                     z:40  │  top bar, name only
│                                      │
│ xiao                                 │
│     song                             │  grid break: song is indented
│ Product designer                     │
│ Meta                                 │
│                                      │
│ Work.                    01 / 04     │
│ ┌────────────┐ ┌──                   │
│ │ picture    │ │ next card peeks     │  grid break: the next card
│ │            │ │                     │  crosses the right edge
│ └────────────┘ └──                   │
│  ▢ sage under the picture            │
│  title, company, one line, metric    │
│                                      │
│ work     contact     resume    z:40  │  thumb bar
└──────────────────────────────────────┘
```

The desktop company legend is off. Those stems need width this screen does not have. Meta is the current place, and it is one line.

### Case study

Facts are a list: label, then the value, with a hairline between them. Not four desktop cells stacked. The two WhatsApp cards stack, full width, so the message can be read. Body text stays one column.

### Resume

The sheet is the page. "Download PDF" is a full-width sage button fixed just above the thumb bar.

### Contact

The address is a full-width button, not a line of small type.

## 3. Timing notation

| Element | Trigger | Spring/Duration | Delay | Easing |
|---------|---------|-----------------|-------|--------|
| Name letters | Load | opacity 500ms | 40ms, capped | cubic-bezier(0.16, 1, 0.3, 1) |
| Role lines | Load | opacity 400ms | 400ms | ease-out |
| Reel | Horizontal scroll | snap, no spring | — | scroll-snap |
| Bar | Tap | color 200ms | — | — |

## 4. Fallback behavior

- **`prefers-reduced-motion`:** Name and role are visible immediately. The reel still snaps. Snapping is how you move between projects.
- **Under 640px:** This layout.
- **640px and up:** Desktop. This file does not apply.
- **Performance:** No pin, no parallax, no blur on the phone. The reel is one horizontal scroller.
