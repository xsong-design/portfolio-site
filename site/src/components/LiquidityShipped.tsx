import { LineMark } from "@/components/VisualStage";

const frame = "my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10";
const line =
  "font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]";
const shot = "w-full rounded-xl border border-white/10";
const plate = "rounded-xl border border-white/10";

export function GuidanceRail() {
  return (
    <figure className={frame}>
      <p className={`max-w-[34rem] ${line}`}>
        The rail card, opened onto the <LineMark>steps that changed</LineMark>.
      </p>
      <div className="mt-8 flex flex-col items-center gap-4 lg:flex-row lg:items-start">
        <img
          src="/images/work/mml-l2-guidance.png"
          alt="An ad set in Ads Manager. A guidance card on the right-hand rail says the ad set includes marketing messages because an admin turned them on for the account."
          className={`${shot} min-w-0 lg:flex-1`}
        />
        <img
          src="/images/work/mml-guidance-expanded.png"
          alt="The guidance card expanded. It says the budget is spent on a mix of ads and messages, the audience can be a subscriber list, and estimated daily results include how many messages the campaign could deliver."
          className={`${shot} w-full max-w-[16rem] lg:w-[16rem] lg:shrink-0`}
        />
      </div>
    </figure>
  );
}

function Figure({ tone }: { tone: string }) {
  return (
    <svg viewBox="0 0 64 78" className={`h-16 w-14 ${tone}`} aria-hidden>
      <circle cx="32" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M14 72c2.2-16 9.2-24 18-24s15.8 8 18 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandoffPair() {
  return (
    <figure className={frame}>
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-10">
        <p className={`max-w-[16rem] ${line}`}>
          One person enables it. Another <LineMark>creates the campaign</LineMark>.
        </p>
        <div className="grid items-start gap-6 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-4" role="img" aria-label="One person enables marketing messages on the account. A different person later creates the campaign in the ads flow.">
          <div className="flex flex-col items-center gap-3">
            <Figure tone="text-[#C6E3BE]" />
            <p className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-[#C6E3BE]">Enables</p>
            <div className="w-full max-w-[13rem] rounded-lg border border-[#C6E3BE]/50 px-3 py-3">
              <p className="font-mono text-[0.5rem] font-medium uppercase tracking-[0.12em] text-[#C8C8C2]">Account</p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-[0.75rem] leading-snug text-[#E7E4DC]">Marketing messages</span>
                <span className="relative h-3.5 w-6 shrink-0 rounded-full bg-[#C6E3BE]" aria-hidden>
                  <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-[#243024]" />
                </span>
              </div>
            </div>
          </div>
          <p className="hidden self-center font-mono text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-[#A8A8A0] sm:block">Later</p>
          <div className="flex flex-col items-center gap-3">
            <Figure tone="text-[#E7E4DC]" />
            <p className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-[#E7E4DC]">Creates</p>
            <div className="w-full max-w-[13rem] rounded-lg border border-[#C8C8C2]/40 px-3 py-3">
              <p className="font-mono text-[0.5rem] font-medium uppercase tracking-[0.12em] text-[#C8C8C2]">Ad set</p>
              <div className="mt-3 space-y-2" aria-hidden>
                <span className="block h-1.5 w-full rounded-sm bg-[#C8C8C2]/35" />
                <span className="block h-1.5 w-4/5 rounded-sm bg-[#C8C8C2]/35" />
                <span className="block h-1.5 w-3/5 rounded-sm bg-[#C8C8C2]/25" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

export function InlineGuidance() {
  return (
    <figure className={frame}>
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-10">
        <p className={`max-w-[16rem] ${line}`}>
          The <LineMark>note</LineMark> on the budget, beside that same rail.
        </p>
        <img
          src="/images/work/mml-inline-guidance.png"
          alt="The ad set scrolled to Budget. A note says a campaign with ads and marketing messages spends the budget on an optimized mix. The guidance card remains on the right-hand rail."
          className={shot}
        />
      </div>
    </figure>
  );
}

const pair = "grid items-center gap-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-10";

export function ReportingOnboarding() {
  return (
    <figure className={frame}>
      <div className={pair}>
        <p className={`max-w-[16rem] ${line}`}>
          After the first mixed send, the table can track <LineMark>both</LineMark>.
        </p>
        <img
          src="/images/work/mml-reporting-onboarding.png"
          alt="A note on the ads table. It says results from ads and marketing messages can be tracked in one place, and offers to add Messages Delivered. The choices are Not now and Add messages delivered."
          className={shot}
        />
      </div>
    </figure>
  );
}

export function ReportingBreakdown() {
  return (
    <figure className={frame}>
      <div className={pair}>
        <p className={`max-w-[16rem] ${line}`}>
          WhatsApp marketing messages sits with the other <LineMark>placements</LineMark>.
        </p>
        <img
          src="/images/work/mml-reporting-breakdown.png"
          alt="A placement breakdown of a campaign. WhatsApp marketing messages appears alongside Facebook placements such as Feed and Reels."
          className={shot}
        />
      </div>
    </figure>
  );
}

export function ReportingSupport() {
  return (
    <figure className={frame}>
      <div className={pair}>
        <p className={`max-w-[16rem] ${line}`}>
          The filter and the <LineMark>definition</LineMark>, so the column belongs in the ads table.
        </p>
        <div className="grid">
          <img
            src="/images/work/mml-reporting-definition.png"
            alt="The Messages Delivered column. Its definition counts marketing messages that were delivered."
            className={`${plate} col-start-1 row-start-1 w-[88%] justify-self-end shadow-[0_16px_40px_rgba(0,0,0,0.28)]`}
          />
          <img
            src="/images/work/mml-reporting-filter.png"
            alt="A filter on the ads table for Messages Delivered, set to greater than zero."
            className={`${plate} col-start-1 row-start-1 mt-[28%] w-[70%] origin-top-left -rotate-2 justify-self-start shadow-[0_22px_48px_rgba(0,0,0,0.4)]`}
          />
        </div>
      </div>
    </figure>
  );
}
