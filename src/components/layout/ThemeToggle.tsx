"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

interface ThemeToggleProps {
  className?: string;
}

const emptySubscribe = () => () => {};

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = theme === "dark";
  const label = isDark ? t.nav.switchToLight : t.nav.switchToDark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={mounted ? label : t.nav.switchToLight}
      title={mounted ? label : t.nav.switchToLight}
      className={`group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer ${className}`}
    >
      {mounted ? (
        isDark ? (
          <Sun
            size={14}
            strokeWidth={1.8}
            className="transition-transform duration-300 group-hover:rotate-45"
          />
        ) : (
          <Moon
            size={14}
            strokeWidth={1.8}
            className="transition-transform duration-300 group-hover:-rotate-12"
          />
        )
      ) : (
        <span className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}
