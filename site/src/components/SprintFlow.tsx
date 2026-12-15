import { type ReactNode } from "react";

const people = ["#C6E3BE", "#E7E4DC", "#9BB596", "#F0E6D4", "#6E8A72"];

function Person({ color }: { color: string }) {
  return (
    <span
      className="-ml-2.5 grid h-9 w-9 place-items-center rounded-full border-2 border-[#2C332C] first:ml-0"
      style={{ backgroundColor: color, color: "#243024" }}
    >
      <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden>
        <circle cx="16" cy="12.5" r="4.2" fill="currentColor" />
        <path d="M8 26.5c1.1-4.6 4-7 8-7s6.9 2.4 8 7" fill="currentColor" />
      </svg>
    </span>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-[4.75rem] flex-col justify-center rounded-lg border border-[#C8C8C2]/35 bg-[#243024] px-2 py-2" aria-hidden>
      {children}
    </div>
  );
}

function Bar({ width = "w-full", on = false }: { width?: string; on?: boolean }) {
  return <span className={`block h-1.5 rounded-sm ${width} ${on ? "bg-[#C6E3BE]" : "bg-[#C8C8C2]/30"}`} />;
}

function Discovery() {
  return (
    <Frame>
      <div className="space-y-1.5">
        <Bar width="w-3/5" />
        <div className="rounded-sm bg-[#C6E3BE]/15 px-1.5 py-1">
          <Bar on />
        </div>
        <Bar width="w-2/3" />
      </div>
    </Frame>
  );
}

function Activation() {
  return (
    <Frame>
      <div className="flex items-center justify-between gap-2 rounded-md border border-[#C8C8C2]/35 px-1.5 py-1.5">
        <span className="font-display text-[0.625rem] font-semibold text-[#E7E4DC]">Opt in</span>
        <span className="relative h-3 w-5 rounded-full bg-[#C6E3BE]">
          <span className="absolute right-0.5 top-0.5 h-2 w-2 rounded-full bg-[#243024]" />
        </span>
      </div>
    </Frame>
  );
}

function Readiness() {
  const rows = ["Contacts", "Auto-reply"];
  return (
    <Frame>
      <div className="space-y-1.5">
        {rows.map((row) => (
          <div key={row} className="flex items-center gap-1.5">
            <span className="grid h-2.5 w-2.5 place-items-center rounded-[2px] bg-[#C6E3BE] text-[0.5rem] leading-none text-[#243024]">
              ✓
            </span>
            <span className="font-display text-[0.625rem] font-semibold text-[#E7E4DC]">{row}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Creation() {
  return (
    <Frame>
      <div className="grid grid-cols-2 gap-1">
        <div className="rounded-sm border border-[#C8C8C2]/35 px-1.5 py-1">
          <p className="font-mono text-[0.5rem] font-medium uppercase tracking-[0.08em] text-[#C8C8C2]">Ad</p>
          <span className="mt-1 block h-1 w-full rounded-sm bg-[#C8C8C2]/35" />
        </div>
        <div className="rounded-sm bg-[#C6E3BE]/15 px-1.5 py-1">
          <p className="font-mono text-[0.5rem] font-medium uppercase tracking-[0.08em] text-[#C6E3BE]">Message</p>
          <span className="mt-1 block h-1 w-full rounded-sm bg-[#C6E3BE]" />
        </div>
      </div>
    </Frame>
  );
}

function Performance() {
  const rows = [true, true, false];
  return (
    <Frame>
      <div className="space-y-1.5">
        {rows.map((on, index) => (
          <div key={index} className="flex items-center gap-1.5">
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${on ? "bg-[#C6E3BE]" : "bg-[#C8C8C2]/35"}`} />
            <Bar width={index === 1 ? "w-4/5" : "w-full"} on={on} />
          </div>
        ))}
      </div>
    </Frame>
  );
}

const stages = [
  { id: "01", name: "Discovery", line: "Entry points toward trying it", screen: Discovery },
  { id: "02", name: "Activation", line: "Opt in on the ad account", screen: Activation },
  { id: "03", name: "Readiness", line: "Contacts and an auto-reply", screen: Readiness },
  { id: "04", name: "Creation", line: "Ads and messages together", screen: Creation },
  { id: "05", name: "Performance", line: "Metrics in one table", screen: Performance },
];

function StageCard({ stage }: { stage: (typeof stages)[number] }) {
  const Screen = stage.screen;
  return (
    <div>
      <p className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-[#C6E3BE]">
        {stage.id}
      </p>
      <p className="mt-1 mb-3 font-display text-[0.9375rem] font-semibold leading-snug tracking-[-0.02em] text-[#E7E4DC]">
        {stage.name}
      </p>
      <Screen />
      <p className="mt-2 text-[0.75rem] leading-snug text-[#C8C8C2]">{stage.line}</p>
    </div>
  );
}

function AlignLabel() {
  return (
    <p className="mb-4 hidden font-mono text-[0.5625rem] font-medium uppercase tracking-[0.16em] lg:invisible lg:block" aria-hidden>
      My part
    </p>
  );
}

export function SprintFlow() {
  const early = stages.slice(0, 3);
  const mine = stages.slice(3);

  return (
    <figure className="my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
      <p className="font-mono text-[0.5625rem] font-medium uppercase tracking-[0.16em] text-[#C6E3BE]">
        The sprint
      </p>
      <div className="mt-3 flex" role="img" aria-label="Teammates on the marketing messages sprint">
        {people.map((color) => (
          <Person key={color} color={color} />
        ))}
      </div>

      <ol className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-3">
        {early.map((stage) => (
          <li key={stage.id} className="lg:pt-4">
            <AlignLabel />
            <StageCard stage={stage} />
          </li>
        ))}
        <li className="rounded-2xl bg-[#3E4E3E] px-3 py-4 sm:px-4 lg:col-span-2">
          <p className="mb-4 font-mono text-[0.5625rem] font-medium uppercase tracking-[0.16em] text-[#C6E3BE]">
            My part
          </p>
          <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-4">
            {mine.map((stage) => (
              <li key={stage.id}>
                <StageCard stage={stage} />
              </li>
            ))}
          </ol>
        </li>
      </ol>

      <figcaption className="mt-8 font-mono text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-[#A8A8A0]">
        Tested with businesses. Vetted with ads and marketing messages leadership.
      </figcaption>
    </figure>
  );
}
