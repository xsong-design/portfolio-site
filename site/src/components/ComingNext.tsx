import { Countdown } from "@/components/PasswordGate";
import { WALMART_FULFILLMENT_AT } from "@/lib/premiere";

export default function ComingNext() {
  return (
    <section aria-label="Walmart fulfillment is coming soon" className="page-pad pb-16 pt-4 sm:pb-24">
      <p className="font-display text-[clamp(1.5rem,2.8vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-text">
        Walmart fulfillment is coming soon.
      </p>
      <Countdown until={WALMART_FULFILLMENT_AT} kicker="In one week" className="mt-6 max-w-[18rem]" />
    </section>
  );
}
