import { LineMark, PhoneFan } from "@/components/VisualStage";

const phones = [
  {
    src: "/images/work/tipping-arrived.png?v=2",
    alt: "The driver has arrived. The map says your driver is here, meet at the front door, and the button is Rate your driver. The driver is Rodrigo.",
  },
  {
    src: "/images/work/tipping-second-chance.png?v=2",
    alt: "Feedback and tipping for Rodrigo. Nothing is selected, and the tip is $0. Choices are $2, $4, $6, and Custom. 100% of tips go to the driver.",
  },
  {
    src: "/images/work/tipping-post-delivery.png",
    alt: "Feedback and tipping after delivery. Rodrigo’s tip is $4, with Edit beside it, so the amount can change. 100% of tips go to the driver.",
  },
];

export function TippingAfter() {
  return (
    <div className="my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-10">
        <p className="max-w-[15rem] font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
          After drop-off, <LineMark>rate</LineMark> the driver and set a <LineMark>tip</LineMark>, or change the one from checkout.
        </p>
        <PhoneFan phones={phones} />
      </div>
    </div>
  );
}
