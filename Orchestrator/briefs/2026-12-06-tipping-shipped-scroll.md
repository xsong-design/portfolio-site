# Brief: Scroll the shipped checkout to the store delivery tip

- **Date:** 2026-12-06
- **From:** Xiao (via Orchestrator)
- **To:** Front End
- **Priority:** P0
- **Related files:** `site/src/components/ShippedCheckout.tsx`, `site/content/work/driver-tipping-walmart.mdx`, `site/public/images/work/tipping-review-order.png`

## Verbatim
> For the final what shipped, this is the checkout screen. This is the entirety. What you need to do is put this in the same aspect ratio as the rest of the phone screens. However, giving you the whole screen allows you to scroll the page. So you could scroll down throughout the checkout flow and then stop at the delivery from store, store delivery section to show where we actually placed it and what it actually looked like.

## Intent
What shipped shows the real review order inside a phone the same shape as the other screens. Scrolling the page moves through the checkout and stops on the store delivery tip, under the payment method.

## Scope
- In: The shipped checkout figure. Phone aspect 375×812. Scroll from the top of review order to the tip module.
- Out: The rating screen. The placement wireframe. The hero phones.

## Constraints
The tip shipped under the payment method. Reduced motion shows that frame without scrolling. Do not add a name from the screen to the alt text.

## Ask
Replace the empty shipped figure with the scrolling phone.

## Done when
- The phone matches the other screens.
- Page scroll runs the checkout and holds on the store delivery tip.
- $4 is the selected amount in that frame, with the payment method above it.
