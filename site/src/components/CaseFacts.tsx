import type { ReactNode } from "react";
import { LineMark, VisualStage } from "@/components/VisualStage";

type Cell = { kicker: string; text?: ReactNode; lines?: ReactNode[] };

const openings: Record<
  string,
  {
    line: ReactNode;
    cells: Cell[];
    src?: string;
    alt: string;
    phone?: ReactNode;
    phoneLabel?: string;
    mark?: string;
    phones?: { src: string; alt: string }[];
    aside?: ReactNode;
    drawing?: ReactNode;
  }
> = {
  "marketing-message-liquidity": {
    src: "/images/work/mml-ads-set.png",
    alt: "Ads Manager ad set. The budget covers ads and marketing messages, and a side note says the ad set includes marketing messages.",
    phone: <WhatsAppPhone />,
    phoneLabel:
      "A WhatsApp message from LaLueur. Buy 1 get 1 free, code BUYONEGETONE, with Copy offer code and Shop now.",
    line: (
      <>
        Helping businesses reach <LineMark>new customers</LineMark> and follow up with{" "}
        <LineMark>existing ones</LineMark>. <LineMark>Two strategies</LineMark> and{" "}
        <LineMark>one budget</LineMark>.
      </>
    ),
    cells: [
      {
        kicker: "Problem",
        text: "The person creating a campaign is often not the person who turned marketing messages on. They still work in the ads flow they already know, so the change is easy to miss.",
      },
      {
        kicker: "Solution",
        text: "Marketing messages move into the campaign advertisers already use, on one shared budget. Optimized delivery chooses the mix of ads and messages.",
      },
      {
        kicker: "Role",
        text: "Senior designer on the end-to-end with a design lead. I focused on creation and performance. Budget comprehension and reporting was the work that followed.",
      },
      {
        kicker: "Impact",
        text: "Liquidity enables a new strategy, marketing messages, to run with traditional ads. The brief hypothesized about $3.5 billion in incremental revenue by 2030.",
      },
    ],
  },
  "driver-tipping-walmart": {
    alt: "Walmart review order with a store delivery tip, and the tipping module overlapping the phone.",
    aside: <TippingHero />,
    line: (
      <>
        <LineMark>Tipping</LineMark> at checkout, so Walmart’s customers can reward a <LineMark>professional delivery</LineMark>.
      </>
    ),
    cells: [
      {
        kicker: "Problem",
        text: (
          <>
            During COVID, grocery deliveries spiked, and Walmart did not have a{" "}
            <strong className="font-semibold text-text">fleet</strong> to meet the demand. A lot of
            customers could not get their groceries, or the delivery was a poor experience. The tip sat
            after delivery because Walmart had a contract with DoorDash and was reliant on that
            experience.
          </>
        ),
      },
      {
        kicker: "Solution",
        text: (
          <>
            Tipping moved into Walmart{" "}
            <strong className="font-semibold text-text">checkout</strong>, and it applied only to{" "}
            <strong className="font-semibold text-text">grocery delivery</strong>. All of the tip
            goes to the driver, so customers can reward good work. That helped Walmart build and
            retain its own fleet, so more delivery slots could open without relying on DoorDash.
          </>
        ),
      },
      {
        kicker: "Role",
        lines: [
          <>
            Did deep research on the <strong className="font-semibold text-text">moat of tipping</strong>.
          </>,
          <>
            Worked with the <strong className="font-semibold text-text">checkout leads</strong> on where it sits.
          </>,
          <>
            Designed the <strong className="font-semibold text-text">end-to-end</strong> of how customers tip
            their drivers.
          </>,
        ],
      },
      {
        kicker: "Impact",
        text: (
          <>
            Tip rates rose by{" "}
            <strong className="font-semibold text-text">more than 20%</strong>. Drivers were being
            rewarded, and a growing number spent more time on Spark, Walmart’s driver fleet. They passed that on to customers
            through better deliveries.
          </>
        ),
      },
    ],
  },
  "walmart-fulfillment": {
    alt: "Three Walmart screens. Shipping, the shop home, and delivery from a nearby supercenter.",
    phones: [
      {
        src: "/images/work/fulfillment-shipping.png",
        alt: "Shipping is selected. The note says 2-day shipping, dropped off by FedEx or UPS, and orders over $35 ship free.",
      },
      {
        src: "/images/work/fulfillment-home.png",
        alt: "The Walmart shop. Search sits above a pickup or delivery choice, then departments and general merchandise.",
      },
      {
        src: "/images/work/fulfillment-delivery.png",
        alt: "Delivery is selected. A nearby supercenter is chosen, with delivery today from 6pm to 8pm.",
      },
    ],
    line: (
      <>
        Without <LineMark>where a shopper lived</LineMark>, <LineMark>shipping dates</LineMark> and store inventory could not be accurate.
      </>
    ),
    cells: [
      {
        kicker: "Problem",
        text: "Project Glass put the full inventory in one app. Without knowing where a shopper lived, there was no accurate way to show shipping dates, or which items a store could pick up and deliver.",
      },
      {
        kicker: "Solution",
        text: "Project Glass merged the orange grocery app and the blue Walmart.com app into one storefront, so Walmart could compete with Amazon. Shoppers could mix shipping, pickup, and delivery in one cart.",
      },
      {
        kicker: "Role",
        text: "I was the design lead across the funnel. A shopper’s primary address decided the fulfillment options, the inventory, and the features they saw.",
      },
      {
        kicker: "Impact",
        text: "One search could show about 420 million online products beside about 120,000 store items. A choice of 30-minute store delivery, curbside pickup, or two-day shipping filtered that list.",
      },
    ],
  },
  "scaling-marketing-messages": {
    alt: "A stand-in for marketing messages outside Ads Manager. The shipped screens are not on this page yet.",
    mark: "Messages",
    line: (
      <>
        Helping businesses send <LineMark>marketing messages</LineMark> where they{" "}
        <LineMark>already work</LineMark>.
      </>
    ),
    cells: [
      {
        kicker: "Problem",
        text: "After Liquidity, marketing messages still depended on Ads Manager. Smaller businesses work in Meta Business Suite, and a Shopify store could send order updates but not a campaign.",
      },
      {
        kicker: "Solution",
        text: "Audience send moved into Meta Business Suite, and onto Shopify and WooCommerce. When service messages started charging, businesses heard before the bill.",
      },
      {
        kicker: "Role",
        text: "I focused on audience send, helped on trigger send, and worked the billing communication with the monetization team.",
      },
      {
        kicker: "Impact",
        text: "The same messages could be created where the business already was, including the paths that used to be free.",
      },
    ],
  },
  "search-browse-walmart": {
    alt: "",
    phones: [
      {
        src: "/images/work/search-batteries.png",
        alt: "Walmart search for AA batteries. Top Picks shows a top selling pack and a highest rated pack.",
      },
      {
        src: "/images/work/search-tvs.png",
        alt: "Walmart search for 55 inch Samsung Smart TVs. Top Picks shows vibrant colors and best picture.",
      },
      {
        src: "/images/work/search-rugs.png",
        alt: "Walmart search for rugs. Shop By asks where the rug goes: living room, kitchen, or bathroom.",
      },
    ],
    line: (
      <>
        Helping shoppers navigate the <LineMark>vast ocean</LineMark> that is{" "}
        <LineMark>search & browse</LineMark>.
      </>
    ),
    cells: [
      {
        kicker: "Problem",
        text: (
          <>
            People could not find the product they were looking for. A search for AA batteries
            returned <strong className="font-semibold text-text">thousands of items</strong>, and
            area rugs, the #1 search on the site, returned{" "}
            <strong className="font-semibold text-text">hundreds of thousands</strong>. Sort and
            filter were not enough when every query used the same layout.
          </>
        ),
      },
      {
        kicker: "Solution",
        text: (
          <>
            Search became a{" "}
            <strong className="font-semibold text-text">stack of modules</strong> that changes with
            the query and with what someone is shopping for.{" "}
            <strong className="font-semibold text-text">Top Picks</strong> pulls four choices out of
            the list. <strong className="font-semibold text-text">Shop By</strong> lets people narrow
            with pictures, like the room a rug is for, when the filter words do not mean much.
          </>
        ),
      },
      {
        kicker: "Role",
        lines: [
          <>
            Learned <strong className="font-semibold text-text">shopping habits</strong> with{" "}
            <strong className="font-semibold text-text">user research</strong>.
          </>,
          <>
            Led ideation with a few <strong className="font-semibold text-text">category specialists</strong>{" "}
            on the <strong className="font-semibold text-text">top queries</strong>, and with designers
            from other verticals.
          </>,
          <>
            Collaborated with other designers, PMs, and engineers to build a{" "}
            <strong className="font-semibold text-text">foundation for modular search</strong>.
          </>,
        ],
      },
      {
        kicker: "Impact",
        text: (
          <>
            On queries with both modules, actions to cart fell from{" "}
            <strong className="font-semibold text-text">about 20 to about 14</strong>, and the first
            four results were more relevant. The same modules held up on a quick trip, like
            batteries, and on a higher consideration search, like a TV or a rug. They were built to{" "}
            <strong className="font-semibold text-text">scale</strong>, so other category specialists
            could use them on their own search queries.
          </>
        ),
      },
    ],
  },
};

function TippingHero() {
  return (
    <div className="flex w-full items-center justify-end gap-4 sm:gap-6">
      <img
        src="/images/work/tipping-checkout.png"
        alt="Walmart review order. The payment method sits above a $4 store delivery tip. Choices are $2, $4, $6, and Custom, and the screen says 100% of tips go to the driver."
        className="w-[min(10rem,52%)] shrink-0 rounded-[1.42rem] shadow-[0_18px_40px_rgba(0,0,0,0.32)] sm:w-[min(12rem,52%)]"
      />
      <img
        src="/images/work/tipping-post-delivery.png"
        alt="Feedback and tipping after delivery. Rodrigo’s tip is $4, with Edit beside it, so the amount can change. 100% of tips go to the driver."
        className="w-[min(8.9rem,46%)] shrink-0 rounded-[1.26rem] shadow-[0_18px_40px_rgba(0,0,0,0.32)] sm:w-[min(10.7rem,46%)]"
      />
    </div>
  );
}

function WhatsAppPhone() {
  return (
    <img
      src="/images/work/mml-lalueur.png"
      alt="A WhatsApp message from LaLueur. Buy 1 get 1 free, code BUYONEGETONE, with Copy offer code and Shop now."
      className="h-full w-full object-contain"
    />
  );
}

export function screenFor(slug: string) {
  return openings[slug] ?? null;
}

export function CaseFacts({
  slug,
  part = "all",
}: {
  slug: string;
  part?: "all" | "stage" | "pillars";
}) {
  const opening = openings[slug];
  if (!opening) return null;

  const stage = (
    <VisualStage
      src={opening.src}
      alt={opening.alt}
      phone={opening.phone}
      phoneLabel={opening.phoneLabel}
      phones={opening.phones}
      aside={opening.aside}
      mark={opening.mark}
    >
      {opening.line}
    </VisualStage>
  );

  const pillars = (
    <div className="grid grid-cols-1 gap-y-8 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-2 lg:gap-x-16 lg:gap-y-10">
        {opening.cells.map((cell) => (
          <div key={cell.kicker}>
            <h2 className="font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-accent-text">
              {cell.kicker}
            </h2>
            {cell.lines ? (
              <div className="mt-2.5 space-y-1 text-[0.9375rem] leading-[1.55] text-text-secondary">
                {cell.lines.map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            ) : (
              <p className="mt-2.5 text-[0.9375rem] leading-[1.55] text-text-secondary">
                {cell.text}
              </p>
            )}
          </div>
        ))}
    </div>
  );

  if (part === "stage") return stage;
  if (part === "pillars") return pillars;
  return (
    <>
      {stage}
      {pillars}
    </>
  );
}
