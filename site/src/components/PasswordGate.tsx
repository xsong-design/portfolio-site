"use client";

import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { LIQUIDITY_PREMIERE_AT } from "@/lib/premiere";

const KEY = "work-access";
const PASSWORD = "snowbird";

const boot = `try{if(sessionStorage.getItem("${KEY}")==="1")document.documentElement.dataset.workOpen="1"}catch(e){}`;

const hideStudy = `html:not([data-work-open]) [data-study]{display:none!important}html[data-work-open] [data-gate]{display:none!important}`;
const hideRest = `html:not([data-work-open]) [data-rest]{display:none!important}html[data-work-open] [data-gate]{display:none!important}`;

function usePassword() {
  const [error, setError] = useState(false);
  const [password, setPassword] = useState("");

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (password.trim().toLowerCase() !== PASSWORD) {
      setError(true);
      return;
    }
    sessionStorage.setItem(KEY, "1");
    document.documentElement.dataset.workOpen = "1";
    setError(false);
    requestAnimationFrame(() => {
      const rest = document.querySelector("[data-rest]");
      if (rest instanceof HTMLElement) {
        rest.tabIndex = -1;
        rest.focus({ preventScroll: true });
      }
    });
  }

  return { error, password, setPassword, setError, onSubmit };
}

function PasswordFields({
  error,
  password,
  setPassword,
  setError,
}: {
  error: boolean;
  password: string;
  setPassword: (value: string) => void;
  setError: (value: boolean) => void;
}) {
  return (
    <>
      <label className="mt-10 block">
        <span className="font-mono text-[0.5625rem] font-medium tracking-[0.14em] uppercase text-text-muted">
          Password
        </span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setError(false);
          }}
          className={`mt-3 w-full border-b bg-transparent py-3 font-display text-[1.35rem] text-text outline-none ${
            error ? "border-accent-text" : "border-border"
          }`}
        />
      </label>
      <div className="mt-8 flex items-center gap-6">
        <button
          type="submit"
          disabled={password.length === 0}
          className="font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase text-accent-text disabled:text-text-muted"
        >
          Enter
        </button>
        {error ? (
          <p className="text-sm text-text-secondary">That password does not open it.</p>
        ) : null}
      </div>
    </>
  );
}

export function WorkAccessBoot({ rest = false }: { rest?: boolean }) {
  useLayoutEffect(() => {
    const open = () => {
      try {
        if (sessionStorage.getItem(KEY) === "1") {
          document.documentElement.dataset.workOpen = "1";
        }
      } catch {
        /* private mode */
      }
    };
    open();
    window.addEventListener("pageshow", open);
    return () => window.removeEventListener("pageshow", open);
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: boot }} />
      <style>{rest ? hideRest : hideStudy}</style>
    </>
  );
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function useCountdown(until: number) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (now === null) return null;
  const total = Math.max(0, Math.floor((until - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export function Countdown({
  until,
  kicker,
  className = "",
  tone = "ink",
}: {
  until: number;
  kicker: string;
  className?: string;
  tone?: "ink" | "onDark";
}) {
  const left = useCountdown(until);
  const units = [
    ["Days", left?.days],
    ["Hours", left?.hours],
    ["Minutes", left?.minutes],
    ["Seconds", left?.seconds],
  ] as const;
  const label = left
    ? `${left.days} days, ${left.hours} hours, ${left.minutes} minutes, and ${left.seconds} seconds remaining`
    : "Countdown";
  const kickerColor = tone === "onDark" ? "text-[#C6E3BE]" : "text-accent";
  const numberColor = tone === "onDark" ? "text-[#E7E4DC]" : "text-accent-text";

  return (
    <div className={className}>
      <p className={`mb-3 font-mono text-[0.5625rem] font-medium tracking-[0.16em] uppercase ${kickerColor}`}>
        {kicker}
      </p>
      <div className="grid grid-cols-4 gap-x-3" role="timer" aria-label={`${kicker}. ${label}`}>
        {units.map(([name, value]) => (
          <div key={name}>
            <p className={`font-display text-[clamp(1.35rem,2vw,1.75rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums ${numberColor}`}>
              {value == null ? "—" : pad(value)}
            </p>
            <p className={`mt-1.5 font-mono text-[0.5625rem] font-medium tracking-[0.12em] uppercase ${kickerColor}`}>
              {name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PremiereCountdown({
  className = "",
  until = LIQUIDITY_PREMIERE_AT,
}: {
  className?: string;
  until?: number;
}) {
  return <Countdown until={until} kicker="Case study coming" className={className} />;
}

export function PremiereGate({ until = LIQUIDITY_PREMIERE_AT }: { until?: number }) {
  const left = useCountdown(until);
  const units = [
    ["Days", left?.days],
    ["Hours", left?.hours],
    ["Minutes", left?.minutes],
    ["Seconds", left?.seconds],
  ] as const;
  const label = left
    ? `${left.days} days, ${left.hours} hours, ${left.minutes} minutes, and ${left.seconds} seconds remaining`
    : "Countdown";

  return (
    <div data-premiere className="page-pad mt-20 pb-10">
      <div className="flex min-h-[32rem] flex-col items-center justify-center bg-accent-text px-6 py-[clamp(4.5rem,12vw,7.5rem)] text-center text-[#E7F3E2]">
        <p className="pl-[0.22em] font-mono text-[0.6875rem] font-medium tracking-[0.22em] uppercase text-[#C6E3BE]">
          Case study coming
        </p>
        <span className="mt-7 block h-px w-12 bg-[#C6E3BE]" aria-hidden />
        <div className="mt-10 grid w-full max-w-[40rem] grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-6" role="timer" aria-label={`Case study coming. ${label}`}>
          {units.map(([name, value]) => (
            <div key={name}>
              <p className="font-display text-[clamp(3.25rem,16vw,5.5rem)] font-bold leading-[0.8] tracking-[-0.06em] tabular-nums sm:text-[clamp(2.4rem,7vw,5.5rem)]">
                {value == null ? "—" : pad(value)}
              </p>
              <p className="mt-4 font-mono text-[0.625rem] font-medium tracking-[0.18em] uppercase text-[#C6E3BE]">
                {name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StudyGate({ eyebrow }: { eyebrow?: string }) {
  const fields = usePassword();

  return (
    <div data-gate className="page-pad mt-16 border-t border-border pt-16 pb-4">
      <form onSubmit={fields.onSubmit} className="w-full max-w-md">
        <p className="font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase text-text-muted">
          {eyebrow ? `${eyebrow} · private` : "Private"}
        </p>
        <p className="mt-4 text-[1.0625rem] leading-[1.7] text-text-secondary">
          The rest of this study opens with a password.
        </p>
        <PasswordFields
          error={fields.error}
          password={fields.password}
          setPassword={fields.setPassword}
          setError={fields.setError}
        />
      </form>
    </div>
  );
}

export function WorkLock({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  const fields = usePassword();

  return (
    <>
      <WorkAccessBoot />
      <div data-gate className="flex min-h-[100svh] items-center page-pad pb-28">
        <form onSubmit={fields.onSubmit} className="w-full max-w-md">
          <p className="font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase text-text-muted">
            {eyebrow ? `${eyebrow} · private` : "Private"}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[0.95] tracking-[-0.03em] text-text">
            {title}
          </h1>
          <p className="mt-6 text-[1.0625rem] leading-[1.7] text-text-secondary">
            This study opens with a password.
          </p>
          <PasswordFields
          error={fields.error}
          password={fields.password}
          setPassword={fields.setPassword}
          setError={fields.setError}
        />
        </form>
      </div>
      <div data-study>{children}</div>
    </>
  );
}
