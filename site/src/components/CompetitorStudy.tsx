import { LineMark } from "@/components/VisualStage";

const steps = [
  { id: "Slot selection", tip: "", names: [] as string[] },
  { id: "Search", tip: "", names: [] as string[] },
  { id: "Checkout", tip: "Pre-transaction", names: ["Uber", "Instacart", "Grubhub", "Postmates"] },
  { id: "Delivery", tip: "", names: [] as string[] },
  { id: "Delivered", tip: "Post-delivery", names: ["DoorDash", "Target", "Shipt"] },
];

function StepMark({ names }: { names: string[] }) {
  const marked = names.length > 0;
  return (
    <span
      className={`relative z-10 block rounded-full ${
        marked ? "h-3 w-3 bg-[#C6E3BE]" : "h-2.5 w-2.5 border border-[#C8C8C2]/70 bg-[#2C332C]"
      }`}
    />
  );
}

function ServiceMark({ name }: { name: string }) {
  return (
    <img
      src={`/images/logos/apps/${name.toLowerCase()}.png`}
      alt=""
      className="h-5 w-5 shrink-0 rounded-[4px] object-cover"
    />
  );
}

function StepCopy({ id, tip, names }: { id: string; tip: string; names: string[] }) {
  return (
    <>
      <p
        className={`font-mono text-[0.5625rem] font-medium uppercase tracking-[0.12em] ${
          names.length > 0 ? "text-[#C6E3BE]" : "text-[#A8A8A0]"
        }`}
      >
        {id}
      </p>
      {tip ? (
        <p className="mt-1 max-w-[9rem] font-mono text-[0.5rem] font-medium uppercase tracking-[0.08em] text-[#E6E6E0]">
          {tip}
        </p>
      ) : null}
      {names.length > 0 ? (
        <ul className="mt-2 space-y-1.5">
          {names.map((name) => (
            <li
              key={name}
              className="flex items-center gap-1.5 font-mono text-[0.625rem] tracking-[0.08em] text-[#E6E6E0] uppercase"
            >
              <ServiceMark name={name} />
              {name}
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

export function CompetitorStudy() {
  return (
    <figure className="my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-10">
        <p className="max-w-[16rem] font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
          <LineMark>Pre-transaction</LineMark> tipping is the convention. Ours sat <LineMark>post-delivery</LineMark>.
        </p>

        <div>
          <ol className="flex flex-col sm:hidden">
            {steps.map((step, index) => (
              <li key={step.id} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3">
                <div className="flex flex-col items-center">
                  <StepMark names={step.names} />
                  {index < steps.length - 1 ? <span className="my-1 w-px flex-1 bg-[#C8C8C2]/35" /> : null}
                </div>
                <div className={index < steps.length - 1 ? "pb-4" : ""}>
                  <StepCopy id={step.id} tip={step.tip} names={step.names} />
                </div>
              </li>
            ))}
          </ol>

          <ol className="hidden sm:grid sm:grid-cols-5">
            {steps.map((step, index) => (
              <li key={step.id} className="flex flex-col items-start text-left">
                <div className="relative flex h-3 w-full items-center">
                  <span
                    className={`absolute top-1/2 h-px -translate-y-1/2 bg-[#C8C8C2]/35 ${
                      index === 0 ? "left-1.5 right-0" : index === steps.length - 1 ? "left-0 w-1.5" : "inset-x-0"
                    }`}
                  />
                  <span className="relative z-10 flex h-3 w-3 items-center justify-center">
                    <StepMark names={step.names} />
                  </span>
                </div>
                <div className="mt-3 pr-2">
                  <StepCopy id={step.id} tip={step.tip} names={step.names} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </figure>
  );
}
