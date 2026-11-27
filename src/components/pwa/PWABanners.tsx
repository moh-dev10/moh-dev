"use client";

import { RefreshCw, WifiOff, X } from "lucide-react";
import { useOnlineStatus, useServiceWorkerUpdate } from "@/hooks/usePWA";
import { useLanguage } from "@/context/LanguageContext";

export default function PWABanners() {
  const isOnline = useOnlineStatus();
  const { hasUpdate, applyUpdate, dismissUpdate } = useServiceWorkerUpdate();
  const { t } = useLanguage();

  return (
    <>
      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 start-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--foreground)] shadow-[var(--shadow-float)]"
        >
          <WifiOff size={14} className="shrink-0 text-[var(--accent)]" />
          <span>{t.pwa.offlineBanner}</span>
        </div>
      )}

      {hasUpdate && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 end-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-xs text-[var(--foreground)] shadow-[var(--shadow-float)]"
        >
          <RefreshCw size={14} className="shrink-0 text-[var(--accent)]" />
          <span className="font-medium">{t.pwa.updateTitle}</span>
          <button
            type="button"
            onClick={applyUpdate}
            className="rounded-full bg-[var(--accent)] px-3 py-1 font-mono text-[11px] font-bold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            {t.pwa.updateButton}
          </button>
          <button
            type="button"
            onClick={dismissUpdate}
            aria-label={t.pwa.dismissButton}
            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--foreground)] cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </>
  );
}
