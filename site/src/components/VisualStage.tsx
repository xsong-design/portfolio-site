import type { ReactNode } from "react";

export function LineMark({ children }: { children: ReactNode }) {
  return (
    <em className="font-display not-italic text-[#C6E3BE]">
      {children}
    </em>
  );
}

export function PhoneFan({
  phones,
  fit = "aside",
}: {
  phones: { src: string; alt: string }[];
  fit?: "aside" | "stage";
}) {
  const stage = fit === "stage";
  const place = stage
    ? ["z-10 w-[8.5rem] translate-y-3 sm:w-[10.2rem]", "z-30 w-[10rem] sm:w-[12rem]", "z-20 w-[8.5rem] -translate-y-4 sm:w-[10.2rem]"]
    : [
        "z-10 w-[32%] translate-y-5 sm:w-[10.2rem]",
        "z-30 w-[36%] sm:w-[12rem]",
        "z-20 w-[32%] -translate-y-7 sm:w-[10.2rem]",
      ];

  return (
    <div
      className={
        stage
          ? "flex items-center justify-center gap-3 sm:gap-5"
          : "flex items-center justify-start gap-3 sm:gap-6 lg:justify-end"
      }
    >
      {phones.map((phone, index) => (
        <img
          key={phone.src}
          src={phone.src}
          alt={phone.alt}
          className={`rounded-[1.15rem] shadow-[0_18px_40px_rgba(0,0,0,0.32)] ${place[index] ?? ""}`}
        />
      ))}
    </div>
  );
}

function CompanyMark({ company }: { company?: string }) {
  const name = company?.toLowerCase() ?? "";
  if (name.includes("walmart")) {
    return (
      <img
        src="/images/logos/walmart-spark.svg"
        alt="Walmart"
        className="h-8 w-auto shrink-0 sm:h-10"
      />
    );
  }
  if (name.includes("meta")) {
    return (
      <img
        src="/images/logos/meta.svg"
        alt="Meta"
        className="h-5 w-auto shrink-0 sm:h-7"
      />
    );
  }
  return null;
}

export function ScreenStage({
  src,
  alt = "",
  phone,
  phones,
  company,
  aside,
  flush = false,
  drawing,
}: {
  src?: string;
  alt?: string;
  phone?: ReactNode;
  phones?: { src: string; alt: string }[];
  company?: string;
  aside?: ReactNode;
  flush?: boolean;
  drawing?: ReactNode;
}) {
  return (
    <div
      className={`flex h-full w-full overflow-hidden ${
        drawing ? "items-stretch bg-[#2C332C]" : "items-center bg-[#2C332C]"
      } ${
        flush
          ? "gap-3 rounded-none px-4 py-5"
          : drawing
            ? "gap-2 rounded-[28px] px-3 py-3 sm:gap-4 sm:px-6"
            : "gap-4 rounded-[28px] px-5 py-7 sm:gap-8 sm:px-10"
      }`}
    >
      {company ? (
        <div className="self-center">
          <CompanyMark company={company} />
        </div>
      ) : null}
      <div className={`flex min-w-0 flex-1 items-center justify-center ${drawing ? "h-full min-h-0 self-stretch" : ""}`}>
        {drawing ? (
          <div className="h-full w-full">{drawing}</div>
        ) : aside ? (
          <div className="w-full [&>div]:justify-center">{aside}</div>
        ) : phones && phones.length > 0 ? (
          <PhoneFan phones={phones} fit={flush ? "aside" : "stage"} />
        ) : (
          <div className="relative w-full max-w-[40rem] pr-[16%]">
            {src ? (
              <img src={src} alt={alt} className="w-full rounded-xl shadow-medium" />
            ) : (
              <div
                role="img"
                aria-label={alt}
                className="flex aspect-[1024/728] w-full items-center justify-center rounded-xl bg-[#F4F4F1] font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase text-[#5C6560]"
              >
                Desktop
              </div>
            )}
            {phone ? (
              <div className="@container absolute right-0 top-1/2 aspect-[390/844] h-[80%] w-auto -translate-y-1/2">
                {phone}
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}

export function CaseStage({
  children,
  left,
  right,
  className = "",
}: {
  children: ReactNode;
  left: ReactNode;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`my-10 rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 ${className}`}>
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-8">
        <div className="max-w-[15rem] font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2] [&_p]:m-0 [&_p]:font-display [&_p]:text-[length:inherit] [&_p]:font-semibold [&_p]:leading-[1.35] [&_p]:tracking-[-0.02em] [&_p]:text-[#C8C8C2]">
          {children}
        </div>
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
          <div className={right ? "relative z-10 min-w-0 sm:flex-1" : "relative w-[62%] sm:w-[40%] sm:max-w-[15rem]"}>{left}</div>
          {right ? <div className="relative z-20 w-[62%] sm:-ml-14 sm:w-[40%] sm:max-w-[15rem]">{right}</div> : null}
        </div>
      </div>
    </div>
  );
}

export function VisualStage({
  src,
  alt = "",
  phone,
  phoneLabel,
  phones,
  aside,
  mark = "Desktop",
  children,
}: {
  src?: string;
  alt?: string;
  phone?: ReactNode;
  phoneLabel?: string;
  phones?: { src: string; alt: string }[];
  aside?: ReactNode;
  mark?: string;
  children?: ReactNode;
}) {
  const phonesOnly = !children && phones && phones.length > 0;
  const paired = Boolean(aside) || Boolean(phones && phones.length > 0);
  return (
    <div className="rounded-[28px] bg-[#2C332C] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
      {phonesOnly ? (
        <div className="flex justify-center">
          <PhoneFan phones={phones} />
        </div>
      ) : (
      <div
        className={`grid items-center gap-8 ${
          paired
            ? "lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-8"
            : "lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-12"
        }`}
      >
        <p
          className={`font-display text-[clamp(1.25rem,1.7vw,1.5rem)] font-semibold leading-[1.35] tracking-[-0.02em] text-[#C8C8C2] ${
            paired ? "max-w-[15rem]" : "max-w-sm"
          }`}
        >
          {children}
        </p>
        {aside ? (
          <div className="flex justify-end">{aside}</div>
        ) : phones && phones.length > 0 ? (
          <PhoneFan phones={phones} />
        ) : (
        <div className="relative w-full pr-[12%]">
          {src ? (
            <img src={src} alt={alt} className="w-full rounded-xl shadow-medium" />
          ) : (
            <div
              role="img"
              aria-label={alt}
              className="flex aspect-[1024/728] w-full items-center justify-center rounded-xl bg-[#F4F4F1] font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase text-[#5C6560]"
            >
              {mark}
            </div>
          )}
          {phone ? (
            <div className="@container absolute right-0 top-1/2 aspect-[390/844] h-[80%] w-auto -translate-y-1/2">
              {phone}
            </div>
          ) : null}
          {phoneLabel ? <p className="sr-only">{phoneLabel}</p> : null}
        </div>
        )}
      </div>
      )}
    </div>
  );
}
