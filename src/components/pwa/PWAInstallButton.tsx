"use client";

import { useState } from "react";
import { Download, Share, PlusSquare, X } from "lucide-react";
import { usePWAInstall } from "@/hooks/usePWA";
import { useLanguage } from "@/context/LanguageContext";
import BrandLogo from "@/components/ui/BrandLogo";

interface PWAInstallButtonProps {
  variant?: "desktop" | "compact" | "mobile";
  className?: string;
}

export default function PWAInstallButton({
  variant = "desktop",
  className = "",
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { t } = useLanguage();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  const handleClick = () => {
    if (isInstallable) {
      void install();
      return;
    }
    if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  const label = isInstallable ? t.pwa.installApp : t.pwa.installOnIOS;

  return (
    <>
      {variant === "compact" ? (
        <button
          type="button"
          onClick={handleClick}
          aria-label={t.pwa.installAppAria}
          title={label}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer ${className}`}
        >
          {isInstallable ? <Download size={14} /> : <Share size={14} />}
        </button>
      ) : variant === "mobile" ? (
        <button
          type="button"
          onClick={handleClick}
          aria-label={t.pwa.installAppAria}
          className={`flex w-full items-center justify-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] cursor-pointer ${className}`}
        >
          {isInstallable ? (
            <Download size={16} className="text-[var(--accent)]" />
          ) : (
            <Share size={16} className="text-[var(--accent)]" />
          )}
          <span>{label}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          aria-label={t.pwa.installAppAria}
          className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer whitespace-nowrap ${className}`}
        >
          {isInstallable ? <Download size={13} /> : <Share size={13} />}
          <span>{label}</span>
        </button>
      )}

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
        >
          <div className="relative w-full max-w-sm rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-[var(--shadow-float)]">
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              aria-label={t.pwa.iosClose}
              className="absolute end-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <X size={15} />
            </button>

            <div className="mb-4 flex items-center gap-3">
              <BrandLogo variant="mark" size="md" />
              <div>
                <h3
                  id="ios-install-title"
                  className="font-heading text-base font-bold text-[var(--foreground)]"
                >
                  {t.pwa.iosModalTitle}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {t.pwa.iosModalSubtitle}
                </p>
              </div>
            </div>

            <ol className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 text-xs text-[var(--foreground)]">
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] font-mono text-[11px] font-bold text-[var(--accent)]">
                  1
                </span>
                <span className="flex items-center gap-1.5 leading-relaxed">
                  <Share size={14} className="shrink-0 text-[var(--accent)]" />
                  <span>{t.pwa.iosStep1}</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] font-mono text-[11px] font-bold text-[var(--accent)]">
                  2
                </span>
                <span className="flex items-center gap-1.5 leading-relaxed">
                  <PlusSquare
                    size={14}
                    className="shrink-0 text-[var(--accent)]"
                  />
                  <span>{t.pwa.iosStep2}</span>
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-4 w-full rounded-full bg-[var(--accent)] py-2.5 text-xs font-bold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
            >
              {t.pwa.iosClose}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
