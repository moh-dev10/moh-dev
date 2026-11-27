"use client";

import {
  ArrowUpRight,
  ArrowUpLeft,
  Check,
  Code2,
  Globe2,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const technologies = [
  "React",
  "Next.js",
  "Node.js",
  "WooCommerce",
];

export default function HeroVisual() {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      aria-hidden="true"
      className="relative"
    >
      <div
        className="decorative-grid absolute -inset-8 -z-10 rounded-3xl opacity-60"
      />
      <div className="animate-float-slow relative mx-auto w-full max-w-[620px]">
        {/* Main browser / developer card */}
        <div className="relative z-10 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
          {/* Browser bar */}
          <div className="flex h-12 items-center justify-between border-b border-[var(--border)] px-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#30343B]" />
              <span className="h-3 w-3 rounded-full bg-[#464B54]" />
              <span className="h-3 w-3 rounded-full bg-[#858991]" />
            </div>

            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              mohdev — portfolio
            </span>

            <span className="rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-[9px] text-[var(--text-muted)]">
              v1.0
            </span>
          </div>

          {/* Developer identity */}
          <div className="px-6 pt-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)] font-heading text-lg font-bold text-[var(--foreground)]">
                  M<span className="text-[var(--accent)]">.</span>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-base font-bold text-[var(--foreground)]">
                      Moh Dev
                    </span>

                    <span className="rounded bg-[var(--surface-muted)] px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-[var(--accent)]">
                      Full-Stack
                    </span>
                  </div>

                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {isRTL ? "مطور ومبرمج ويب" : "Web Developer"}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 font-mono text-[9px] text-[var(--accent)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span>{t.hero.visual.online}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 font-mono text-[9px] text-[var(--text-muted)]">
              <Globe2 size={12} />
              <span>{t.hero.visual.location}</span>
            </div>
          </div>

          {/* Code panel - LTR for code consistency */}
          <div dir="ltr" className="mx-6 mt-5 overflow-hidden rounded-xl border border-[var(--border)] bg-[#08090B] text-left">
            {/* Code header */}
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
              <div className="flex items-center gap-2">
                <Code2
                  size={13}
                  className="text-[var(--accent)]"
                />

                <span className="font-mono text-[10px] text-[#858991]">
                  developer.ts
                </span>
              </div>

              <span className="font-mono text-[9px] text-[#858991]">
                TypeScript
              </span>
            </div>

            {/* Code */}
            <div className="px-5 py-5 font-mono text-[11px] leading-6">
              <p>
                <span className="text-[#858991]">const</span>{" "}
                <span className="text-[#F5F5F5]">developer</span>{" "}
                <span className="text-[#858991]">=</span>{" "}
                <span className="text-[#C5C7CC]">{"{"}</span>
              </p>

              <p className="pl-5">
                <span className="text-[#858991]">stack:</span>{" "}
                <span className="text-[#C5C7CC]">
                  [&quot;React&quot;, &quot;Next.js&quot;,
                </span>
              </p>

              <p className="pl-14 text-[#C5C7CC]">
                &quot;Node.js&quot;, &quot;PostgreSQL&quot;]
              </p>

              <p className="pl-5">
                <span className="text-[#858991]">focus:</span>{" "}
                <span className="text-[#F5F5F5]">
                  {t.hero.visual.codeFocus}
                </span>
                <span className="text-[#858991]">,</span>
              </p>

              <p className="pl-5">
                <span className="text-[#858991]">architecture:</span>{" "}
                <span className="text-[#C5C7CC]">
                  {t.hero.visual.codeArch}
                </span>
                <span className="text-[#858991]">,</span>
              </p>

              <p className="pl-5">
                <span className="text-[#858991]">performance:</span>{" "}
                <span className="text-[#C5C7CC]">
                  {t.hero.visual.codePerf}
                </span>
              </p>

              <p>
                <span className="text-[#C5C7CC]">{"};"}</span>
              </p>
            </div>
          </div>

          {/* Build output */}
          <div className="mx-6 mt-3 rounded-xl border border-[var(--border)] bg-[#08090B]/60 px-4 py-4">
            <div dir="ltr" className="flex items-center gap-2 font-mono text-[10px]">
              <span className="text-[var(--text-muted)]">$</span>
              <span className="text-[var(--text-secondary)]">npm run build</span>
            </div>

            <div className="mt-2 flex items-center gap-2 font-mono text-[10px]">
              <Check
                size={12}
                className="text-[var(--accent)]"
              />
              <span className="text-[var(--foreground)]">
                {t.hero.visual.buildReady}
              </span>
            </div>
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 px-6 py-5">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-[var(--border)] bg-[#08090B] px-3 py-1.5 font-mono text-[9px] text-[var(--text-secondary)]"
              >
                {technology}
              </span>
            ))}

            <span className="rounded-full bg-[var(--accent)] px-3 py-1.5 font-mono text-[9px] font-semibold text-[#08090B]">
              {t.hero.visual.more}
            </span>
          </div>
        </div>

        {/* Floating conversion card - mirrored position in RTL */}
        <div className={`animate-float absolute top-24 z-20 flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-3 shadow-[0_15px_40px_rgba(0,0,0,0.45)] ${
          isRTL ? "-right-8" : "-left-10"
        }`}>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)] text-[#08090B]">
            <ArrowIcon size={18} />
          </div>

          <div>
            <p className="font-heading text-xs font-bold text-[var(--foreground)]">
              {t.hero.visual.conversionTitle}
            </p>

            <p className="font-mono text-[9px] text-[var(--text-muted)]">
              {t.hero.visual.conversionSub}
            </p>
          </div>
        </div>

        {/* Floating performance card - mirrored position in RTL */}
        <div className={`animate-float absolute -bottom-8 z-20 rounded-xl border border-[var(--border)] bg-[#08090B] px-4 py-3 shadow-[0_20px_50px_rgba(0,0,0,0.55)] ${
          isRTL ? "-left-7" : "-right-7"
        }`}>
          <div className="flex items-center gap-2">
            <Zap
              size={13}
              className="text-[var(--accent)]"
            />

            <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--text-secondary)]">
              {t.hero.visual.engineeringTitle}
            </span>
          </div>

          <p className="mt-1 font-heading text-sm font-bold text-[var(--foreground)]">
            {t.hero.visual.scaleTitle}
          </p>
        </div>

        {/* Decorative accent */}
        <div className={`absolute top-1/2 z-20 h-5 w-5 -translate-y-1/2 rounded-full border border-[var(--accent)] bg-[var(--surface)] p-1 ${
          isRTL ? "-left-9" : "-right-9"
        }`}>
          <div className="h-full w-full rounded-full bg-[var(--accent)]" />
        </div>
      </div>
    </div>
  );
}