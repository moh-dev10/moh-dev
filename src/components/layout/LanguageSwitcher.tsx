"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Language } from "@/data/translations";
import { Globe } from "lucide-react";

interface LanguageSwitcherProps {
  className?: string;
  variant?: "desktop" | "mobile";
}

const LANGUAGE_OPTIONS: {
  code: Language;
  shortLabel: string;
  fullLabel: string;
  ariaLabel: string;
}[] = [
  {
    code: "en",
    shortLabel: "EN",
    fullLabel: "English",
    ariaLabel: "Switch to English",
  },
  {
    code: "fr",
    shortLabel: "FR",
    fullLabel: "Français",
    ariaLabel: "Passer en français",
  },
  {
    code: "ar",
    shortLabel: "العربية",
    fullLabel: "العربية",
    ariaLabel: "التبديل إلى العربية",
  },
];

export default function LanguageSwitcher({
  className = "",
  variant = "desktop",
}: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();

  if (variant === "mobile") {
    return (
      <div
        className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 ${className}`}
      >
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
          <Globe size={14} className="text-[var(--accent)]" />
          <span>{t.nav.languageLabel}</span>
        </div>
        <div
          role="group"
          aria-label={t.nav.languageLabel}
          className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--background)] p-1"
        >
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                lang={opt.code}
                onClick={() => setLanguage(opt.code)}
                aria-pressed={active}
                aria-label={opt.ariaLabel}
                className={`rounded-md px-2.5 py-1 text-xs transition-colors duration-200 ${
                  opt.code !== "ar" ? "font-mono" : "font-medium"
                } ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-foreground)] font-bold"
                    : "text-[var(--text-secondary)] hover:text-[var(--foreground)]"
                }`}
              >
                {opt.fullLabel}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={`inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-mono transition-colors duration-200 hover:border-[var(--border-strong)] ${className}`}
    >
      {LANGUAGE_OPTIONS.map((opt) => {
        const active = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            lang={opt.code}
            onClick={() => setLanguage(opt.code)}
            aria-pressed={active}
            aria-label={opt.ariaLabel}
            className={`rounded-full px-2 sm:px-2.5 py-1 text-[10px] transition-all duration-200 whitespace-nowrap ${
              opt.code !== "ar" ? "tracking-wider" : ""
            } ${
              active
                ? "bg-[var(--surface-muted)] font-bold text-[var(--foreground)]"
                : "text-[var(--text-secondary)] hover:text-[var(--foreground)]"
            }`}
          >
            {opt.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
