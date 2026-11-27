"use client";

import { useRouter, usePathname } from "next/navigation";
import MobileMenu from "./MobileMenu";
import DesktopNav from "./DesktopNav";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import PWAInstallButton from "@/components/pwa/PWAInstallButton";
import BrandLogo from "@/components/ui/BrandLogo";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const { t } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/#hero");
    }
  };

  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      const target = document.querySelector("#contact");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      e.preventDefault();
      router.push("/#contact");
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-md transition-colors duration-200">
      <nav className="container-main flex h-16 items-center justify-between gap-4">
        {/* Brand / Logo */}
        <a
          href="#hero"
          onClick={handleLogoClick}
          className="shrink-0 transition-opacity hover:opacity-85"
          aria-label={t.nav.backToTop}
        >
          <BrandLogo variant="full" size="sm" />
        </a>

        {/* Navigation */}
        <DesktopNav />

        {/* Theme toggle, Language switcher & CTA */}
        <div className="hidden items-center gap-3 md:flex shrink-0">
          <PWAInstallButton variant="desktop" />
          <ThemeToggle />
          <LanguageSwitcher />

          <a
            href="#contact"
            onClick={handleCtaClick}
            className="rounded-3xl bg-[var(--surface)] !text-[var(--foreground)] border border-[var(--border-strong)] px-5 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-200 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:!text-[var(--accent-foreground)] whitespace-nowrap"
          >
            {t.nav.cta}
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:hidden">
          <PWAInstallButton variant="compact" />
          <ThemeToggle />
          <LanguageSwitcher />
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}