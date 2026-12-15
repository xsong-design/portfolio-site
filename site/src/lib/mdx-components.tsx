import { Children, isValidElement, type ReactElement, type ReactNode } from "react";
import type { MDXComponents } from "mdx/types";
import { MessageExamples } from "@/components/MessageExamples";
import { AdsNavMove } from "@/components/AdsNavMove";
import { CaseStage, LineMark, VisualStage } from "@/components/VisualStage";
import { TopPicksPair } from "@/components/TopPicksPlay";
import { PageStructures } from "@/components/PageStructures";
import { CompetitorStudy } from "@/components/CompetitorStudy";
import { SessionReel, DraftStudy } from "@/components/SessionReel";
import SectionDivider from "@/components/SectionDivider";
import { TippingExplore } from "@/components/TippingExplore";
import { TippingCheckout } from "@/components/TippingCheckout";
import { ShippedCheckout } from "@/components/ShippedCheckout";
import { TippingAfter } from "@/components/TippingAfter";
import { SprintFlow } from "@/components/SprintFlow";
import { GuidanceRail, HandoffPair, InlineGuidance, ReportingBreakdown, ReportingOnboarding, ReportingSupport } from "@/components/LiquidityShipped";

function Split({ children, flush, fit }: { children: ReactNode; flush?: boolean; fit?: boolean }) {
  const items = Children.toArray(children);
  const media = items[items.length - 1];
  const copy = items.slice(0, -1);
  return (
    <div
      className={`${flush ? "mb-10 mt-0" : fit ? "my-6" : "my-10"} grid items-center gap-6 lg:gap-10 ${fit ? "lg:grid-cols-[minmax(0,1fr)_auto]" : "lg:grid-cols-2"}`}
    >
      <div className="min-w-0 [&_h2]:mb-4 [&_h2]:mt-0 [&_h3]:mt-0">{copy}</div>
      <div className="min-w-0">{media}</div>
    </div>
  );
}

function headingText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(headingText).join("");
  if (node && typeof node === "object" && "props" in node) {
    return headingText((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

function headingId(node: ReactNode): string {
  return headingText(node)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function Chapter({
  id,
  kicker,
  title,
  toc,
  children,
}: {
  id: string;
  kicker?: string;
  title: string;
  toc?: "off";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-toc={toc === "off" ? "false" : undefined}
      className="mt-20 scroll-mt-24 first:mt-0"
    >
      {kicker ? (
        <p className="mb-3 font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-text-muted">
          {kicker}
        </p>
      ) : null}
      <h2 className="font-display text-[1.75rem] font-bold tracking-[-0.02em] text-text">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Beat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-10">
      <p className="mb-4 font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-accent-text">
        {label}
      </p>
      {children}
    </div>
  );
}

function SendPair() {
  return (
    <figure className="my-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 border border-border">
        <div className="p-6 sm:p-8 border-b sm:border-b-0 sm:border-r border-border">
          <p className="font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-accent-text mb-3">
            Trigger send
          </p>
          <p className="font-display text-[1.35rem] font-semibold tracking-[-0.02em] text-text leading-snug">
            Order confirmed, shipped, delivered
          </p>
        </div>
        <div className="p-6 sm:p-8 bg-accent/10">
          <p className="font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-accent-text mb-3">
            Audience send
          </p>
          <p className="font-display text-[1.35rem] font-semibold tracking-[-0.02em] text-text leading-snug">
            Coupons and sales to a list
          </p>
        </div>
      </div>
      <figcaption className="mt-3 font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase text-text-muted">
        Status messages vs marketing messages — I focused on audience send
      </figcaption>
    </figure>
  );
}

function CompetitorTips() {
  return <CompetitorStudy />;
}

function DeliveryHandoff() {
  return (
    <svg viewBox="0 0 520 220" className="mx-auto w-full max-w-[30rem]" role="img" aria-label="A Spark driver in a blue vest hands a bag of groceries to a smiling customer.">
      <title>A Spark driver hands groceries to a customer.</title>
      <g fill="none" stroke="#C8C8C2" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 196h464" />
        <path d="M400 196V70h78v126" />
        <circle cx="132" cy="54" r="22" />
        <path d="M118 44c5-8 24-8 30 0" />
        <path d="M118 98c-12 8-16 22-12 32" />
        <path d="M114 192c7-18 16-28 26-28s17 12 22 28" />
        <path d="M154 112c26 8 46 6 68 0" />
        <circle cx="360" cy="68" r="20" />
        <path d="M348 58c4-7 22-7 28 0" />
        <path d="M360 88v16" />
        <path d="M344 128c-16 4-28 0-38-12" />
        <path d="M344 192c6-16 14-24 22-24s14 10 18 24" />
        <path d="M214 108h46c8 0 12 6 12 12v26c0 6-6 10-12 10h-46c-8 0-12-4-12-10v-26c0-6 4-12 12-12z" />
        <path d="M226 108c0-8 5-12 10-12s10 4 10 12" />
        <path d="M240 108c0-8 5-12 10-12s10 4 10 12" />
        <path d="M228 122c6 4 10 4 16 0" />
        <path d="M252 130c3 5 3 10 0 14" />
      </g>
      <path d="M112 96c7-18 36-18 44 0v42H112V96z" fill="#2E5F93" stroke="#C8C8C2" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M344 104c5-14 30-14 36 0v40h-36v-40z" fill="none" stroke="#C8C8C2" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M132 104v12M126 110h12M127.5 105.5l9 9M136.5 105.5l-9 9" fill="none" stroke="#FFC220" strokeWidth="1.6" strokeLinecap="round" />
      <g fill="none" stroke="#C6E3BE" strokeWidth="1.7" strokeLinecap="round">
        <path d="M122 58c3.5 6 15 6 19 0" />
        <path d="M352 72c3 5 13 5 16 0" />
      </g>
      <g fill="#C8C8C2">
        <circle cx="124" cy="50" r="1.5" />
        <circle cx="140" cy="50" r="1.5" />
        <circle cx="354" cy="64" r="1.4" />
        <circle cx="368" cy="64" r="1.4" />
      </g>
    </svg>
  );
}

function SparkParties() {
  return (
    <figure className="my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-10">
        <p className="max-w-[16rem] font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
          A <LineMark>professional delivery</LineMark> gets rewarded, so customers have more time slots and a better experience.
        </p>
        <DeliveryHandoff />
      </div>
    </figure>
  );
}

function WhatsAppPaths() {
  const paths = [
    { id: "01", label: "Trigger send", note: "Order status" },
    { id: "02", label: "Audience send", note: "Campaigns" },
    { id: "03", label: "Service messages", note: "Post-purchase help" },
  ];

  return (
    <figure className="my-10">
      <div className="grid grid-cols-1 sm:grid-cols-3 border border-border">
        {paths.map((path, i) => (
          <div
            key={path.id}
            className={`p-6 sm:p-8 ${
              i < paths.length - 1
                ? "border-b sm:border-b-0 sm:border-r border-border"
                : ""
            } ${path.id === "03" ? "bg-accent/10" : ""}`}
          >
            <p className="font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-accent-text mb-3">
              {path.id}
            </p>
            <p className="font-display text-[1.35rem] font-semibold tracking-[-0.02em] text-text leading-snug">
              {path.label}
            </p>
            <p className="mt-2 font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase text-text-muted">
              {path.note}
            </p>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase text-text-muted">
        Three WhatsApp message paths through Meta
      </figcaption>
    </figure>
  );
}

function CampaignLevels() {
  const levels = [
    { id: "L3", label: "Campaign" },
    { id: "L2", label: "Ad set", note: "Where we shipped" },
    { id: "L1", label: "Ad" },
  ];

  return (
    <figure className="my-10">
      <div className="grid grid-cols-1 sm:grid-cols-3 border border-border">
        {levels.map((level, i) => (
          <div
            key={level.id}
            className={`p-6 sm:p-8 ${
              i < levels.length - 1
                ? "border-b sm:border-b-0 sm:border-r border-border"
                : ""
            } ${level.note ? "bg-accent/10" : ""}`}
          >
            <p className="font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-accent-text mb-3">
              {level.id}
            </p>
            <p className="font-display text-[1.35rem] font-semibold tracking-[-0.02em] text-text leading-snug">
              {level.label}
            </p>
            {level.note ? (
              <p className="mt-2 font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase text-text-muted">
                {level.note}
              </p>
            ) : null}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase text-text-muted">
        Budget for a mixed campaign is set at L2
      </figcaption>
    </figure>
  );
}

function TippingTried({ part = "all" }: { part?: "module" | "place" | "all" }) {
  const options = [
    {
      id: "01",
      label: "Percent or dollars",
      note: "15% / 20% of the order vs $3 / $5",
      part: "module" as const,
    },
    {
      id: "02",
      label: "Empty or preselected",
      note: "A module they opt into vs a tip that stays on unless they remove it",
      part: "module" as const,
    },
    {
      id: "03",
      label: "Above wallet or in the grocery cart",
      note: "Ask at payment vs sit with the grocery order",
      part: "place" as const,
    },
  ].filter((option) => part === "all" || option.part === part);

  return (
    <figure className="my-10">
      <div className="grid grid-cols-1 sm:grid-cols-3 border border-border">
        {options.map((option, i) => (
          <div
            key={option.id}
            className={`p-6 sm:p-8 ${
              i < options.length - 1
                ? "border-b sm:border-b-0 sm:border-r border-border"
                : ""
            }`}
          >
            <p className="font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-accent-text mb-3">
              {option.id}
            </p>
            <p className="font-display text-[1.125rem] font-semibold tracking-[-0.02em] text-text leading-snug">
              {option.label}
            </p>
            <p className="mt-2 font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase text-text-muted">
              {option.note}
            </p>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase text-text-muted">
        Three questions the checkout had to answer
      </figcaption>
    </figure>
  );
}

function OnboardingSketch() {
  return (
    <div
      className="relative h-32 overflow-hidden rounded-lg border border-[#C8C8C2]/25 bg-[#243024]"
      role="img"
      aria-label="A modal at the start of ad creation."
    >
      <div className="absolute inset-0 bg-[#1A1A1A]/45" aria-hidden />
      <div className="absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-md border border-[#C6E3BE]/45 bg-[#2C332C] px-2.5 py-2.5">
        <p className="font-mono text-[0.5rem] font-medium uppercase tracking-[0.1em] text-[#E7E4DC]">Onboarding</p>
        <span className="mt-2 block h-1 w-full rounded-sm bg-[#C8C8C2]/35" aria-hidden />
        <span className="mt-1 block h-1 w-4/5 rounded-sm bg-[#C8C8C2]/25" aria-hidden />
        <span className="mt-2.5 inline-block rounded-sm bg-[#C6E3BE] px-1.5 py-1 font-mono text-[0.45rem] font-medium uppercase tracking-[0.08em] text-[#243024]">
          Continue
        </span>
      </div>
    </div>
  );
}

function LevelSketch({ active }: { active: "campaign" | "adset" }) {
  const crumbs = [
    { id: "campaign", label: "Campaign" },
    { id: "adset", label: "Ad set" },
    { id: "ad", label: "Ad" },
  ] as const;
  const where = active === "campaign" ? "Campaign" : "Ad set";

  return (
    <div
      className="flex h-32 flex-col rounded-lg border border-[#C8C8C2]/25 bg-[#243024] px-3 py-3"
      role="img"
      aria-label={`Breadcrumb. ${where} is the current step. The guidance note spans the trail.`}
    >
      <div className="grid grid-cols-3 gap-1.5">
        {crumbs.map((crumb) => {
          const on = crumb.id === active;
          return (
            <p
              key={crumb.id}
              className={`rounded-md px-1 py-1.5 text-center font-mono text-[0.5rem] font-medium uppercase leading-tight tracking-[0.06em] ${
                on
                  ? "bg-[#C6E3BE] text-[#243024]"
                  : "border border-[#C8C8C2]/25 text-[#A8A8A0]"
              }`}
            >
              {crumb.label}
            </p>
          );
        })}
      </div>
      <div className="mt-3 rounded-md border border-[#C8C8C2]/35 px-2.5 py-2">
        <span className="block h-1 w-full rounded-sm bg-[#C8C8C2]/40" aria-hidden />
        <span className="mt-1 block h-1 w-4/5 rounded-sm bg-[#C8C8C2]/25" aria-hidden />
      </div>
    </div>
  );
}

function ExploreOptions() {
  const options = [
    {
      id: "01",
      label: "Creation onboarding",
      note: "Start of ad creation",
      picked: false,
      sketch: <OnboardingSketch />,
    },
    {
      id: "02",
      label: "L3 campaign card",
      note: "No message controls",
      picked: false,
      sketch: <LevelSketch active="campaign" />,
    },
    {
      id: "03",
      label: "L2 ad set card",
      note: "Where we moved forward",
      picked: true,
      sketch: <LevelSketch active="adset" />,
    },
  ];

  return (
    <figure className="my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
      <p className="max-w-[34rem] font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
        Three places the <LineMark>guidance</LineMark> could sit.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {options.map((option) => (
          <div
            key={option.id}
            className={`rounded-xl border px-4 py-5 ${
              option.picked ? "border-[#C6E3BE]/60 bg-[#C6E3BE]/10" : "border-white/10"
            }`}
          >
            <p className="font-mono text-[0.5625rem] font-medium tracking-[0.15em] uppercase text-[#C6E3BE]">
              {option.id}
            </p>
            <p className="mt-2 font-display text-[1.05rem] font-semibold tracking-[-0.02em] text-[#E7E4DC] leading-snug">
              {option.label}
            </p>
            <div className="mt-4">{option.sketch}</div>
            <p className="mt-3 font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase text-[#A8A8A0]">
              {option.note}
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
}

function PartyMarks({ children }: { children: ReactNode }) {
  const items = Children.toArray(children).filter((child) =>
    isValidElement(child),
  ) as ReactElement<{ children?: ReactNode }>[];
  return (
    <ul className="mb-6 space-y-3">
      {items.map((item) => (
        <li
          key={item.key}
          className="grid grid-cols-[0.375rem_minmax(0,1fr)] gap-x-3.5 text-[1.0625rem] leading-[1.85] text-text-secondary"
        >
          <span className="mt-[0.72rem] h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          <span className="[&_p]:m-0">{item.props.children}</span>
        </li>
      ))}
    </ul>
  );
}

function phoneShot(src: string, alt: string) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-[min(100%,15rem)] rounded-[1.35rem] shadow-[0_18px_40px_rgba(0,0,0,0.32)]"
    />
  );
}

function ShopByScreen() {
  return (
    <div className="my-10">
      <VisualStage
        phones={[
          {
            src: "/images/work/shop-by-rugs-list.png",
            alt: "A Walmart search for rugs. The results are a standard list of area rugs.",
          },
          {
            src: "/images/work/search-rugs.png",
            alt: "After scrolling rug results, Shop By asks where the rug goes: living room, kitchen, or bathroom.",
          },
          {
            src: "/images/work/shop-by-bathroom.png",
            alt: "A Walmart search for bathroom rugs. The list is narrowed to bathroom rugs.",
          },
        ]}
      >
        Search <LineMark>rugs</LineMark>, scroll the list, then narrow to <LineMark>bathroom rugs</LineMark>.
      </VisualStage>
    </div>
  );
}

function ShopByExplorations() {
  return (
    <figure className="my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-10">
        <p className="max-w-[14rem] font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2]">
          Exploring different visual options.
        </p>
        <div>
          <img
            src="/images/work/shop-by-explorations.png?v=3"
            alt="Shop By iterations for televisions and rugs, using image tiles, color, and text. The last screen is the chosen design, a row of clean squares."
            className="w-full"
          />
          <div className="relative mt-3 h-4">
            <p
              className="absolute whitespace-nowrap font-mono text-[0.5625rem] font-medium uppercase tracking-[0.15em] text-[#A8A8A0]"
              style={{ left: "92%", transform: "translateX(-50%)" }}
            >
              Chosen design
            </p>
          </div>
        </div>
      </div>
    </figure>
  );
}

function SpecialistReach({ children }: { children: ReactNode }) {
  return (
    <CaseStage
      className="mt-0"
      left={
        <img
          src="/images/work/search-top-queries.png"
          alt="Spreadsheet of Walmart’s top search queries, with traffic, specificity, and product line."
          className="w-full rounded-xl shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
        />
      }
      right={
        <img
          src="/images/work/search-category-kickoff.png"
          alt="A conference room at Walmart. People sit around a table with laptops and notes for the first kickoff."
          className="w-full rounded-xl shadow-[0_18px_40px_rgba(0,0,0,0.32)]"
        />
      }
    >
      {children}
    </CaseStage>
  );
}

function JourneyTrips() {
  const trips = [
    {
      src: "/images/work/journey-occasion.jpg",
      title: "Occasion",
      line: "Batteries tonight, a restock, or a few visits before a remodel.",
      alt: "Three moments on one path: a person on a sofa at night with a remote, a person filling a basket, and a person measuring a wall in a room being remodeled.",
    },
    {
      src: "/images/work/journey-price.jpg",
      title: "Price sensitivity",
      line: "The cheapest, something they trust, or room to compare.",
      alt: "A shopper between a plain box, a product they are holding, and two similar packages set side by side.",
    },
    {
      src: "/images/work/journey-product.jpg",
      title: "Product type",
      line: "Batteries are a quick pick. TVs and rugs take longer.",
      alt: "A hand picking up a pack of batteries, and a person pausing in a living room in front of a television and a rug.",
    },
  ];

  return (
    <figure className="my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {trips.map((trip) => (
          <div key={trip.title}>
            <img src={trip.src} alt={trip.alt} className="w-full rounded-2xl" />
            <p className="mt-4 font-mono text-[0.5625rem] font-medium tracking-[0.14em] uppercase text-[#C6E3BE]">
              {trip.title}
            </p>
            <p className="mt-2 font-display text-[1.0625rem] font-semibold leading-snug tracking-[-0.02em] text-[#C8C8C2]">
              {trip.line}
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
}

function FigureSlot({
  title,
  caption,
  src,
  alt,
  frame = "full",
}: {
  title: string;
  caption?: string;
  src?: string;
  alt?: string;
  frame?: "full" | "card";
}) {
  return (
    <figure className="my-10">
      {src ? (
        <img
          src={src}
          alt={alt ?? title}
          className={
            frame === "card"
              ? "mx-auto w-full max-w-[22rem] border border-border"
              : "w-full border border-border"
          }
        />
      ) : (
        <div className="flex aspect-[16/9] items-center justify-center border border-border bg-text/[0.03] px-6">
          <p className="font-mono text-[0.5625rem] font-medium tracking-[0.14em] uppercase text-text-muted text-center leading-relaxed">
            {title}
          </p>
        </div>
      )}
      {caption ? (
        <figcaption className="mt-3 font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase text-text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export const mdxComponents: MDXComponents = {
  SendPair,
  CompetitorTips,
  SparkParties,
  TippingTried,
  TippingExplore,
  TippingCheckout,
  ShippedCheckout,
  TippingAfter,
  WhatsAppPaths,
  CampaignLevels,
  ExploreOptions,
  FigureSlot,
  SpecialistReach,
  JourneyTrips,
  PartyMarks,
  DraftStudy,
  SessionReel,
  Split,
  TopPicksPair,
  ShopByScreen,
  ShopByExplorations,
  PageStructures,
  CaseStage,
  SectionDivider,
  MessageExamples,
  AdsNavMove,
  SprintFlow,
  GuidanceRail,
  HandoffPair,
  InlineGuidance,
  ReportingOnboarding,
  ReportingBreakdown,
  ReportingSupport,
  LineMark,
  VisualStage,
  Chapter,
  Beat,
  h2: ({ children }) => (
    <h2
      id={headingId(children)}
      className="font-display scroll-mt-28 text-[1.75rem] font-bold tracking-[-0.02em] text-text mb-4 mt-16 first:mt-0"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.01em] text-text mb-4 mt-10 first:mt-0">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="text-[1.0625rem] leading-[1.85] text-text-secondary mb-5 last:mb-0">
      {children}
    </p>
  ),
  ul: ({ children }) => <ul className="space-y-3 mb-6">{children}</ul>,
  ol: ({ children }) => <ol className="space-y-4 mb-6">{children}</ol>,
  li: ({ children }) => (
    <li className="text-[1.0625rem] leading-[1.85] text-text-secondary pl-6 relative before:content-['—'] before:absolute before:left-0 before:text-accent before:font-mono before:text-sm">
      {children}
    </li>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-text">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="font-display font-medium text-text not-italic">
      {children}
    </em>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-accent pl-6 my-8">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="border-border my-12" />,
  img: ({ src, alt }) => (
    <img
      src={src}
      alt={alt ?? ""}
      className="w-full my-10 border border-border"
    />
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-accent-text underline underline-offset-4 decoration-accent/40 hover:decoration-accent transition-colors duration-200"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  ),
};
