"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { t, isRTL } = useLanguage();
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-24 text-center">
      <div className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
        {t.notFound.badge}
      </div>
      <h1 className="mt-6 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
        {t.notFound.title}
      </h1>
      <p className="mt-4 max-w-md text-sm text-[var(--text-muted)]">
        {t.notFound.description}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-md border border-[var(--accent)] bg-[var(--accent)] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-foreground)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
        >
          <BackArrow size={14} />
          <span>{t.notFound.allProjects}</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-[var(--foreground)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
        >
          <span>{t.notFound.returnHome}</span>
        </Link>
      </div>
    </div>
  );
}
