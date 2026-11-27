"use client";

import Link from "next/link";
import { RefreshCw, WifiOff, ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import BrandLogo from "@/components/ui/BrandLogo";

export default function OfflinePage() {
  const { t, isRTL } = useLanguage();
  const HomeArrow = isRTL ? ArrowRight : ArrowLeft;

  return (
    <main className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 pt-24 pb-16">
      <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center shadow-[var(--shadow-card)]">
        <div className="mb-5 flex justify-center">
          <BrandLogo variant="mark" size="lg" />
        </div>

        <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
          <WifiOff size={12} />
          <span>{t.pwa.offlineBadge}</span>
        </span>

        <h1 className="font-heading text-2xl font-bold tracking-tight text-[var(--foreground)]">
          {t.pwa.offlineTitle}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {t.pwa.offlineDescription}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            <RefreshCw size={14} />
            <span>{t.pwa.retryConnection}</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--background)] px-5 py-2.5 text-xs font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
          >
            <HomeArrow size={14} />
            <span>{t.pwa.backHome}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
