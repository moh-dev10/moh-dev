"use client";

import { useRouter, usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import BrandLogo from "@/components/ui/BrandLogo";
import SocialLinks from "@/components/ui/SocialLinks";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const { t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();

  const handleScrollToTop = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/#hero");
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname === "/") {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      e.preventDefault();
      router.push(`/${href}`);
    }
  };

  const navItems = [
    { label: t.nav.work, href: "#work" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.process, href: "#process" },
    { label: t.nav.stack, href: "#stack" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-12 transition-colors duration-200">
      <div className="container-main flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-start">
          <a
            href="#hero"
            onClick={handleScrollToTop}
            className="shrink-0 transition-opacity hover:opacity-85"
            aria-label={t.nav.backToTop}
          >
            <BrandLogo variant="full" size="sm" />
          </a>

          <span className="hidden sm:inline text-[var(--border-strong)]">|</span>

          <p className="font-mono text-xs text-[var(--text-secondary)]">
            {t.footer.copyright}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-5 font-mono text-xs text-[var(--text-secondary)]"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="hover:text-accent transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <span className="hidden sm:inline text-[var(--border-strong)]">|</span>

          <SocialLinks variant="footer" />

          <button
            type="button"
            onClick={handleScrollToTop}
            aria-label={t.footer.scrollToTop}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--accent)] transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] cursor-pointer"
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
