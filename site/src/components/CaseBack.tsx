"use client";

import { useLayoutEffect, useState, type ReactNode } from "react";
import Link from "next/link";

function originFromHash(): "home" | "work" | null {
  const from = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("from");
  return from === "home" || from === "work" ? from : null;
}

export function CaseBack({ slug }: { slug: string }) {
  return (
    <Link
      href={`/#project-${slug}`}
      className="inline-flex items-center gap-2 font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase text-text-muted hover:text-accent-text transition-colors duration-200"
      data-hover
    >
      ← Back
    </Link>
  );
}

export function OriginLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const [to, setTo] = useState(href);

  useLayoutEffect(() => {
    const from = originFromHash();
    setTo(from ? `${href}#from=${from}` : href);
  }, [href]);

  return (
    <Link href={to} className={className} data-hover>
      {children}
    </Link>
  );
}
