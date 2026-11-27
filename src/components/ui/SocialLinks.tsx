"use client";

import { useLanguage } from "@/context/LanguageContext";

interface SocialLinksProps {
  variant?: "footer" | "contact";
  className?: string;
}

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const INSTAGRAM_URL = "https://www.instagram.com/mohdev10/";

export default function SocialLinks({
  variant = "footer",
  className = "",
}: SocialLinksProps) {
  const { t } = useLanguage();

  if (variant === "contact") {
    return (
      <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.social.instagramAria}
          title={t.social.instagramLabel}
          className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <InstagramIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110" />
          <span>{t.social.instagramLabel}</span>
        </a>

        <button
          type="button"
          disabled
          aria-disabled="true"
          aria-label={t.social.facebookPending}
          title={t.social.facebookPending}
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] opacity-55"
        >
          <FacebookIcon className="h-3.5 w-3.5" />
          <span>{t.social.facebookLabel}</span>
          <span className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">
            {t.social.pendingBadge}
          </span>
        </button>

        <button
          type="button"
          disabled
          aria-disabled="true"
          aria-label={t.social.linkedinPending}
          title={t.social.linkedinPending}
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] opacity-55"
        >
          <LinkedInIcon className="h-3.5 w-3.5" />
          <span>{t.social.linkedinLabel}</span>
          <span className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[var(--text-muted)]">
            {t.social.pendingBadge}
          </span>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-2 ${className}`}
      aria-label={t.contact.socialLabel}
    >
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.social.instagramAria}
        title={t.social.instagramLabel}
        className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]"
      >
        <InstagramIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-105" />
      </a>

      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={t.social.facebookPending}
        title={t.social.facebookPending}
        className="flex h-9 w-9 shrink-0 cursor-not-allowed items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-secondary)] opacity-50"
      >
        <FacebookIcon className="h-4 w-4" />
      </button>

      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={t.social.linkedinPending}
        title={t.social.linkedinPending}
        className="flex h-9 w-9 shrink-0 cursor-not-allowed items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-secondary)] opacity-50"
      >
        <LinkedInIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
