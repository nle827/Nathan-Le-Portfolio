"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Work } from "../data/projects";

const isOffsite = (href: string) => /^https?:/.test(href);

function gradientStyle(g: Work["gradient"]) {
  return {
    backgroundImage: `radial-gradient(at 20% 25%, ${g[0]} 0px, transparent 55%), radial-gradient(at 80% 20%, ${g[1]} 0px, transparent 55%), radial-gradient(at 50% 90%, ${g[2]} 0px, transparent 60%), linear-gradient(135deg, ${g[0]}, ${g[2]})`,
  };
}

function RowLink({ work, children, onActivate }: { work: Work; children: React.ReactNode; onActivate: () => void }) {
  const cls =
    "group grid grid-cols-[auto_1fr] md:grid-cols-[1fr_auto] items-center gap-4 py-5 md:py-6 outline-none focus-visible:bg-[var(--olive-tint)]";
  const handlers = { onMouseEnter: onActivate, onFocus: onActivate };
  // Off-site links open in a new tab; the design site is a static part of this site, so it gets a plain link
  if (work.external && !isOffsite(work.href)) {
    return (
      <a href={work.href} className={cls} {...handlers}>
        {children}
      </a>
    );
  }
  return work.external ? (
    <a href={work.href} target="_blank" rel="noopener noreferrer" className={cls} {...handlers}>
      {children}
    </a>
  ) : (
    <Link href={work.href} className={cls} {...handlers}>
      {children}
    </Link>
  );
}

export default function WorkList({ works }: { works: Work[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-10 md:grid-cols-[1fr_1.05fr] md:gap-14 items-start">
      <ol className="border-t border-[var(--hairline)]">
        {works.map((w, i) => (
          <li key={w.title} className="border-b border-[var(--hairline)]">
            <RowLink work={w} onActivate={() => setActive(i)}>
              {/* Mobile thumbnail */}
              <span
                className="md:hidden relative w-16 h-16 rounded-2xl overflow-hidden animate-drift"
                style={gradientStyle(w.gradient)}
                aria-hidden="true"
              >
                <Image
                  src={w.image}
                  alt=""
                  fill
                  sizes="64px"
                  className={w.imageFit === "cover" ? "object-cover" : "object-contain p-2"}
                  style={w.imagePosition ? { objectPosition: w.imagePosition } : undefined}
                />
              </span>

              <span className="min-w-0">
                <span
                  className={`block text-[26px] sm:text-[30px] font-semibold tracking-[-0.03em] leading-tight transition-colors ${
                    active === i ? "md:text-[var(--ink)]" : "md:text-[var(--ink)]/35"
                  } group-hover:text-[var(--olive)]`}
                >
                  {w.title}
                  {w.external && isOffsite(w.href) && <span className="sr-only"> (opens in a new tab)</span>}
                </span>
                <span className="block mt-1 text-[15px] text-[var(--ink-2)]">{w.kind}</span>
                <span className="md:hidden block mt-1 text-[15px] text-[var(--ink-2)]">{w.line}</span>
              </span>

              <span className="hidden md:block text-[15px] text-[var(--ink-2)] tabular-nums text-right">{w.years}</span>
              <span className="md:hidden col-start-2 text-[14px] text-[var(--ink-2)] tabular-nums -mt-2">{w.years}</span>
            </RowLink>
          </li>
        ))}
      </ol>

      {/* Desktop preview */}
      <div className="hidden md:block sticky top-24" aria-hidden="true">
        <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden">
          {works.map((w, i) => (
            <div
              key={w.title}
              className={`absolute inset-0 animate-drift transition-[opacity,filter] duration-500 ease-out ${
                active === i ? "opacity-100 blur-0" : "opacity-0 blur-md"
              }`}
              style={gradientStyle(w.gradient)}
            >
              <div className={`absolute ${w.imageFit === "cover" ? "inset-8" : "inset-16"}`}>
                <div
                  className={`relative w-full h-full ${
                    w.imageFit === "cover" ? "rounded-[18px] overflow-hidden shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)]" : ""
                  }`}
                >
                  <Image
                    src={w.image}
                    alt=""
                    fill
                    sizes="560px"
                    priority={i === 0}
                    className={w.imageFit === "cover" ? "object-cover" : "object-contain drop-shadow-[0_12px_30px_rgba(0,0,0,0.25)]"}
                  style={w.imagePosition ? { objectPosition: w.imagePosition } : undefined}
                  />
                </div>
              </div>
            </div>
          ))}

          <div className="absolute left-4 right-4 bottom-4 rounded-2xl px-5 py-4 bg-white/55 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6)]">
            <p className="text-[15px] text-[var(--ink)]">{works[active].line}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
