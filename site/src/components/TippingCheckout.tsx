import { LineMark } from "@/components/VisualStage";

function ItemLines() {
  return (
    <div className="mt-2 space-y-1.5" aria-hidden>
      <span className="block h-1.5 w-4/5 rounded-sm bg-[#C8C8C2]/35" />
      <span className="block h-1.5 w-3/5 rounded-sm bg-[#C8C8C2]/35" />
    </div>
  );
}

function TipBox({ name }: { name: string }) {
  return (
    <div className="rounded-lg bg-[#C6E3BE] px-2.5 py-2">
      <p className="font-display text-[0.75rem] font-semibold leading-tight text-[#243024]">{name}</p>
      <div className="mt-1.5 flex gap-1" aria-hidden>
        <span className="h-3 flex-1 rounded-sm bg-[#243024]/15" />
        <span className="h-3 flex-1 rounded-sm bg-[#243024]/45" />
        <span className="h-3 flex-1 rounded-sm bg-[#243024]/15" />
      </div>
    </div>
  );
}

function Bag({
  title,
  note,
  tip,
}: {
  title: string;
  note: string;
  tip?: boolean;
}) {
  return (
    <div className="rounded-lg border border-[#C8C8C2]/35 px-2.5 py-2">
      <p className="font-display text-[0.75rem] font-semibold leading-tight text-[#E7E4DC]">{title}</p>
      <p className="mt-0.5 font-mono text-[0.5rem] font-medium tracking-[0.08em] uppercase text-[#C8C8C2]/75">
        {note}
      </p>
      <ItemLines />
      {tip ? (
        <div className="mt-2">
          <TipBox name="Driver tip" />
        </div>
      ) : null}
    </div>
  );
}

function Row({ title, note }: { title: string; note: string }) {
  return (
    <div className="rounded-lg border border-[#C8C8C2]/35 px-2.5 py-2">
      <p className="font-display text-[0.75rem] font-semibold leading-tight text-[#E7E4DC]">{title}</p>
      <p className="mt-0.5 font-mono text-[0.5rem] font-medium tracking-[0.08em] uppercase text-[#C8C8C2]/75">
        {note}
      </p>
    </div>
  );
}

function Checkout({ where }: { where: "bag" | "pay" }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Bag title="Delivery from store" note="Fulfilled from the store" tip={where === "bag"} />
      <Bag title="Shipping" note="Fulfilled by Walmart" />
      <Row title="Wallet" note="Payment method" />
      {where === "pay" ? <TipBox name="Store delivery tip" /> : null}
      <Row title="Point of sale" note="Subtotal, tax, fees" />
      <div className="rounded-lg bg-[#C8C8C2] py-2 text-center font-display text-[0.7rem] font-semibold text-[#2C332C]">
        Place order
      </div>
    </div>
  );
}

const columns = [
  {
    where: "bag" as const,
    who: "Mine",
    line: "Inside the store bag",
    shipped: false,
  },
  {
    where: "pay" as const,
    who: "Checkout",
    line: "Under the payment method",
    shipped: true,
  },
];

export function TippingCheckout() {
  return (
    <div id="tip-checkout" className="my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-10">
        <p className="max-w-[15rem] font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
          Two places the <LineMark>tip</LineMark> could sit.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          {columns.map((column) => (
            <div key={column.who}>
              <p className="font-mono text-[0.5625rem] font-medium tracking-[0.14em] uppercase text-[#C6E3BE]">
                {column.who}
                {column.shipped ? <span className="text-[#C8C8C2]"> · Shipped</span> : null}
              </p>
              <p className="mt-1 mb-3 font-display text-[0.8125rem] font-semibold leading-snug text-[#E7E4DC]">
                {column.line}
              </p>
              <Checkout where={column.where} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
